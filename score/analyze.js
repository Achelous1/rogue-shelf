// Mono STFT, sine window and overlap-add. A mask partitions each complex bin.
const rate = 16000,
  N = 2048,
  hop = 512
const windowFn = Float32Array.from({ length: N }, (_, i) =>
  Math.sin((Math.PI * (i + 0.5)) / N),
)
const cos = windowFn.map((_, i) => Math.cos((2 * Math.PI * i) / N))
const sin = windowFn.map((_, i) => Math.sin((2 * Math.PI * i) / N))
function fft(x, y, dir) {
  for (let i = 1, j = 0; i < N; i++) {
    let b = N >> 1
    while (j & b) {
      j ^= b
      b >>= 1
    }
    j ^= b
    if (i < j) {
      let a = x[i]
      x[i] = x[j]
      x[j] = a
      a = y[i]
      y[i] = y[j]
      y[j] = a
    }
  }
  for (let m = 1; m < N; m *= 2) {
    for (let i = 0; i < N; i += 2 * m)
      for (let j = 0; j < m; j++) {
        const a = i + j,
          b = a + m,
          k = (j * N) / (2 * m),
          c = cos[k],
          s = dir * sin[k]
        const u = x[b] * c - y[b] * s,
          v = x[b] * s + y[b] * c
        x[b] = x[a] - u
        y[b] = y[a] - v
        x[a] += u
        y[a] += v
      }
  }
}
function frame(data, start) {
  const x = new Float32Array(N),
    y = new Float32Array(N)
  for (let i = 0; i < N; i++) x[i] = (data[start + i] || 0) * windowFn[i]
  fft(x, y, -1)
  const mag = new Float32Array(N / 2 + 1)
  for (let k = 0; k < mag.length; k++) mag[k] = Math.sqrt(x[k] ** 2 + y[k] ** 2)
  return { x, y, mag, start }
}
const clamp = (v) => Math.max(0, Math.min(1, v))
function separate(data, mask, report) {
  const parts = Array.from(
    { length: mask?.count || 4 },
    () => new Float32Array(data.length),
  )
  const masks = parts.map(() => new Float32Array(N / 2 + 1))
  const history = Array.from({ length: 9 }, (_, i) =>
    frame(data, (i - 7) * hop),
  )
  const a = new Float32Array(N),
    b = new Float32Array(N)
  for (let start = -3 * hop; start < data.length; start += hop) {
    const { mag, x, y } = history[4]
    if (mask) {
      mask(history, masks)
      if (start % (hop * 100) === 0)
        report(Math.floor((100 * start) / data.length))
    } else
      // Transients are broadband peaks above the local temporal envelope.
      // Split remaining harmonic energy by register and harmonic brightness.
      for (let k = 0; k < mag.length; k++) {
        const level = mag[k] + 1e-8
        let time = 0,
          band = 0
        for (let j = 0; j < 9; j++) {
          time += history[j].mag[k]
          band += mag[k + j - 4] || 0
        }
        const hz = (k * rate) / N
        const transient = clamp((1 - time / (9 * level)) * 2)
        const noise = clamp((band / level - 1) / 4)
        const drum = clamp(noise * (transient + 0.1) + (hz > 4500 ? 0.5 : 0))
        const bass = (1 - drum) * clamp((165 - hz) / 55)
        const tonal = 1 - drum - bass
        const brightness =
          ((mag[2 * k] || 0) + (mag[3 * k] || 0) + (mag[4 * k] || 0)) / level
        const guitar =
          tonal *
          clamp((hz - 110) / 70) *
          clamp((1800 - hz) / 800) *
          clamp(0.12 + brightness * 0.7)
        masks[0][k] = guitar
        masks[1][k] = bass
        masks[2][k] = drum
        masks[3][k] = tonal - guitar
      }
    for (let p = 0; p < parts.length; p++) {
      for (let k = 0; k < N; k++) {
        const weight = masks[p][Math.min(k, N - k)]
        a[k] = x[k] * weight
        b[k] = y[k] * weight
      }
      fft(a, b, 1)
      for (let i = Math.max(0, -start); i < N && i + start < data.length; i++)
        parts[p][i + start] += (a[i] * windowFn[i]) / (2 * N)
    }
    history.shift()
    history.push(frame(data, start + 5 * hop))
  }
  return parts
}
function rhythm(parts, manual) {
  const step = 160,
    flux = new Float32Array(Math.ceil(parts[0].length / step))
  for (const part of parts) {
    let last = 0
    for (let i = 0; i < flux.length; i++) {
      let power = 0
      for (let j = i * step; j < Math.min(part.length, (i + 1) * step); j++)
        power += part[j] ** 2
      const energy = Math.sqrt(power)
      flux[i] += Math.max(0, energy - last)
      last = energy
    }
  }
  let peak = 0,
    lag = 50,
    first = 0
  for (let t = 33; t <= 86; t++) {
    let sum = 0
    for (let i = t; i < flux.length; i++) sum += flux[i] * flux[i - t]
    if (sum > peak) {
      peak = sum
      lag = t
    }
  }
  const max = flux.reduce((a, b) => Math.max(a, b), 0)
  if (max < 0.0001)
    throw Error(
      '소리가 감지되지 않았습니다. 오디오 공유와 재생 상태를 확인하세요.',
    )
  while (flux[first] < max * 0.09) first++
  return { bpm: manual || Math.round(6000 / lag), offset: first * step }
}
function transcribe(data, p, { bpm, offset }) {
  const step = (rate * 30) / bpm
  const count = Math.ceil((data.length - offset) / step)
  const peaks = [],
    max = [0, 0, 0]
  for (let i = 0; i < count; i++) {
    const start = Math.round(offset + i * step)
    const { mag } = frame(
      data,
      p === 2 ? start - 700 : start + Math.min(300, Math.round(step / 6)),
    )
    const notes = []
    if (p === 2) {
      const bands = [0, 0, 0]
      for (let k = 5; k < mag.length; k++)
        bands[k < 18 ? 0 : k < 380 ? 1 : 2] += mag[k] ** 2
      bands.forEach((e, j) => (max[j] = Math.max(max[j], e)))
      peaks.push(bands)
      continue
    }
    for (let k = 3; k < 300; k++) {
      const m = mag[k],
        left = mag[k - 1],
        right = mag[k + 1]
      if (m <= left || m <= right) continue
      const freq =
        ((k + (0.5 * (right - left)) / (2 * m - left - right)) * rate) / N
      const note = Math.round(69 + 12 * Math.log2(freq / 440))
      if (note < [40, 28, 0, 33, 36][p] || note > [84, 60, 0, 96, 91][p])
        continue
      notes.push({ note, m, freq })
      max[0] = Math.max(max[0], m)
    }
    peaks.push(notes.sort((a, b) => b.m - a.m))
  }
  return peaks.map((list, i) => {
    if (p === 2)
      return [36, 38, 42].filter(
        (_, j) =>
          list[j] > max[j] * 0.08 && list[j] > (peaks[i - 1]?.[j] || 0) * 1.3,
      )
    const keep = []
    for (const item of list) {
      if (item.m < Math.max(max[0] * 0.06, list[0].m * 0.25)) break
      if (
        keep.some(
          (a) =>
            Math.abs(item.freq / a.freq - Math.round(item.freq / a.freq)) <
            0.04,
        )
      )
        continue
      keep.push(item)
      if (keep.length === (p === 3 ? 4 : 1)) break
    }
    return keep.map((n) => n.note).sort((a, b) => a - b)
  })
}
onmessage = async ({ data: { mix, tracks, manual, ai, vocals = true } }) => {
  let model
  const progress = (message) => postMessage({ progress: message })
  try {
    let mask,
      warning = ''
    if (ai) {
      progress('기기에서 AI 모델을 준비하고 있습니다…')
      try {
        importScripts('neural.js')
        if (!tracks)
          mask = createMask(
            await (
              await fetch(vocals ? 'ai/vocal-mask.json' : 'ai/mask.json')
            ).json(),
          )
        model = await loadPitch()
      } catch (error) {
        console.warn(error)
        warning =
          '일부 AI 모델을 불러오지 못해 해당 단계에 기본 분석을 사용했습니다.'
      }
    }
    const parts =
      tracks ||
      separate(mix, mask, (n) => progress('AI 악기 분리 · ' + n + '%'))
    const timing = rhythm(parts, manual)
    const notes = parts.map((part, p) => {
      if (model && p !== 2) {
        try {
          return pitched(model, part, p, timing, (n) =>
            progress(
              'Basic Pitch · ' +
                ['기타', '베이스', '', '피아노', '보컬'][p] +
                ' ' +
                n +
                '%',
            ),
          )
        } catch (error) {
          console.warn(error)
          warning = 'AI 채보 중 오류가 발생해 기본 채보를 사용했습니다.'
          model.dispose()
          model = null
        }
      }
      return transcribe(part, p, timing)
    })
    postMessage(
      {
        ...timing,
        notes,
        parts,
        warning,
        neuralMask: !!mask,
        basicPitch: !!model,
      },
      parts.map((a) => a.buffer),
    )
  } catch (error) {
    postMessage({ error: error.message })
  } finally {
    model?.dispose()
  }
}
