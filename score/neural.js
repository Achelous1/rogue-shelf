// Network trained in train.py. Each FFT bin receives normalized softmax weights.
function createMask(weights) {
  const layers = weights.map(([matrix, bias]) => ({
    matrix: Float32Array.from(matrix),
    bias,
    output: new Float32Array(bias.length),
  }))
  const final = layers.at(-1).output
  const input = new Float32Array(final.length === 5 ? 38 : 30)
  function predict() {
    let x = input
    for (const { matrix, bias, output } of layers) {
      let index = 0
      for (let j = 0; j < bias.length; j++) {
        let value = bias[j]
        for (let i = 0; i < x.length; i++) value += x[i] * matrix[index++]
        output[j] = output === final ? value : Math.max(0, value)
      }
      x = output
    }
    const high = Math.max(...x)
    let sum = 0
    for (let i = 0; i < x.length; i++) sum += x[i] = Math.exp(x[i] - high)
    for (let i = 0; i < x.length; i++) x[i] /= sum
    return x
  }
  const ratios = [0.25, 1 / 3, 0.5, 2 / 3, 1.5, 2, 3, 4, 5]
  function mask(history, masks) {
    const mag = history[4].mag
    const bounds = [0, 16, 40, 120, 400, 1025]
    const bands = bounds
      .slice(1)
      .map((end, i) => Math.max(...mag.subarray(bounds[i], end)))
    const max = Math.max(...bands) + 1e-8
    for (let k = 0; k < mag.length; k++) {
      const base = mag[k] + 1e-8
      let i = 0
      input[i++] = Math.log2(k + 1) - 5
      input[i++] = Math.log(base / max + 0.0001)
      for (const j of [0, 2, 3, 5, 6, 8])
        input[i++] = Math.log(0.01 + history[j].mag[k] / base)
      for (const j of [-6, -3, -2, -1, 1, 2, 3, 6])
        input[i++] = Math.log(
          0.01 + mag[Math.max(0, Math.min(1024, k + j))] / base,
        )
      for (const ratio of ratios)
        input[i++] = Math.log(0.01 + (mag[Math.round(k * ratio)] || 0) / base)
      for (const peak of bands) input[i++] = Math.log(0.01 + peak / base)
      if (final.length === 5) {
        for (const dt of [-3, -1, 1, 3]) {
          for (const shift of [-2, 2]) {
            input[i++] = Math.log(
              0.01 +
                history[4 + dt].mag[Math.max(0, Math.min(1024, k + shift))] /
                  base,
            )
          }
        }
      }
      const probabilities = predict()
      for (let p = 0; p < probabilities.length; p++)
        masks[p][k] = probabilities[p]
    }
  }
  mask.count = final.length
  return mask
}

async function loadPitch() {
  importScripts('ai/tf.min.js', 'ai/tf-backend-wasm.min.js')
  tf.wasm.setWasmPaths(new URL('ai/', self.location.href).href)
  tf.wasm.setThreadsCount(1)
  if (!(await tf.setBackend('wasm'))) throw Error('WASM')
  return tf.loadGraphModel(new URL('ai/model.json', self.location.href).href)
}

// Basic Pitch uses 43844 samples at 22050 Hz. Discard edge predictions
// and map central frames to the same 16 kHz clock as the player.
function pitched(model, data, part, { bpm, offset }, report) {
  const step = (16000 * 30) / bpm
  const rows = Array.from(
    { length: Math.ceil((data.length - offset) / step) },
    () => new Float32Array(88),
  )
  let maximum = 0
  for (const value of data) maximum = Math.max(maximum, Math.abs(value))
  if (maximum < 0.0001) return rows.map(() => [])
  const scale = 16000 / 22050,
    pad = 15 * 256,
    length = 43844,
    stride = length - 2 * pad
  const block = new Float32Array(length)
  for (let start = 0; start * scale < data.length; start += stride) {
    report(Math.floor((100 * start * scale) / data.length))
    for (let i = 0; i < length; i++) {
      const pos = (start + i - pad) * scale,
        j = Math.floor(pos)
      block[i] =
        ((data[j] || 0) * (1 - pos + j) + (data[j + 1] || 0) * (pos - j)) /
        maximum
    }
    tf.tidy(() => {
      const x = tf.tensor3d(block, [1, length, 1])
      const [frames, onsets] = model.execute(x, ['Identity_1', 'Identity_2'])
      const f = frames.dataSync(),
        o = onsets.dataSync()
      for (let i = 15; i < frames.shape[1] - 15; i++) {
        const time = ((start + (i - 15) * 256) * scale - offset) / step
        const row = rows[Math.floor(time + 0.12)]
        if (!row) continue
        for (let n = 0; n < 88; n++) {
          const index = i * 88 + n
          row[n] += f[index] + 0.3 * o[index]
        }
      }
    })
  }
  const low = [40, 28, 0, 21, 36][part],
    high = [84, 60, 0, 108, 91][part]
  const threshold = (0.19 * step) / (256 * scale)
  return rows.map((row) => {
    const notes = []
    for (let midi = low; midi <= high; midi++) {
      const confidence = row[midi - 21]
      if (confidence <= threshold) continue
      // Reject weaker partials, but retain independently strong octave notes.
      if (
        notes.some(
          (root) =>
            [12, 19, 24, 28, 31].includes(midi - root) &&
            confidence < 0.78 * row[root - 21],
        )
      )
        continue
      notes.push(midi)
    }
    return notes
      .sort((a, b) => row[b - 21] - row[a - 21])
      .slice(0, part === 3 ? 6 : 1)
      .sort((a, b) => a - b)
  })
}
