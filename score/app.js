const $ = (id) => document.getElementById(id)
const names = ['기타', '베이스', '드럼', '피아노', '보컬']
const paths = {
  wave: 'M2 11v2m4-7v12M10 2v20m4-15v10m4-13v16m4-10v4',
  link: 'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.5',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  upload: 'M4 15v5h16v-5M12 16V3L7 8m5-5 5 5',
  download: 'M4 15v5h16v-5M12 3v12l-5-5m5 5 5-5',
  print: 'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM18 11h.1',
  play: 'M7 4v16l13-8z',
  pause: 'M6 5h4v14H6zM14 5h4v14h-4z',
  0: 'M12 9 19 2l3 3-7 7c2 6-3 5-5 9-6 3-11-4-7-8 4-1 3-6 9-4zM11 14a1 1 0 1 1-2 0 1 1 0 1 1 2 0M6 16l2 2',
  1: 'M9 10 19 2l3 2-10 9q5 1 0 5l-3 3c-7 3-10-6-5-8l1-1q1-6 4-2zM6 16l2 2',
  2: 'M2 10q10-6 20 0v8q-10 6-20 0zM2 10q10 6 20 0M5 2l7 8m7-8-6 8M4 12l4 8 4-7 4 7 4-8',
  4: 'M8 6a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-4 0h8',
  3: 'M2 4h20v16H2zM7 4v16m5-16v16m5-16v16M6 4v9h2V4m8 0v9h2V4',
}
const icon = (k) =>
  '<svg width="19" height="19" viewBox="0 0 24 24" fill="' +
  (['play', 'pause'].includes(k) ? 'currentColor' : 'none') +
  '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  paths[k] +
  '"/></svg>'
document
  .querySelectorAll('i')
  .forEach((el) => (el.innerHTML = icon(el.dataset.icon)))
$('help').onclick = () => document.querySelector('dialog').showModal()
const pen = $('art').getContext('2d')
pen.canvas.width = 1300
pen.canvas.height = 850
for (let i = 0; i < 82; i++) {
  pen.beginPath()
  const t = i / 82
  for (let x = 0; x < 1300; x += 3) {
    const u = x / 1300,
      env = Math.sin(Math.PI * u) ** 1.6
    const y =
      425 +
      env *
        (Math.sin(u * 10 + t * 4) * 245 +
          Math.cos(u * 17 - t * 3) * 115 +
          140 * (t - 0.5))
    pen.lineTo(x, y)
  }
  pen.strokeStyle =
    'rgba(43,78,246,' + (0.24 + 0.65 * Math.sin(t * Math.PI)) + ')'
  pen.lineWidth = 1.8
  pen.stroke()
}
const sample = [
  [
    64, 67, 72, 67, 64, 67, 72, 76, 62, 67, 71, 67, 62, 67, 71, 74, 60, 64, 69,
    64, 60, 64, 69, 72, 60, 65, 69, 65, 60, 65, 69, 72,
  ],
  [
    36, 36, 43, 43, 36, 36, 43, 43, 31, 31, 38, 38, 31, 31, 38, 38, 33, 33, 40,
    40, 33, 33, 40, 40, 29, 29, 36, 36, 29, 29, 36, 36,
  ],
  Array.from({ length: 32 }, (_, i) => (i % 2 ? [42] : [i % 4 ? 38 : 36, 42])),
  [
    [60, 64, 67],
    [59, 62, 67],
    [60, 64, 69],
    [60, 65, 69],
  ].flatMap((chord) => Array(8).fill(chord)),
  [
    [],
    [],
    67,
    69,
    72,
    [],
    71,
    67,
    62,
    [],
    67,
    69,
    71,
    [],
    67,
    [],
    69,
    72,
    76,
    [],
    72,
    69,
    67,
    [],
    65,
    [],
    69,
    72,
    69,
    67,
    65,
    [],
  ],
].map((track) => track.map((n) => (Array.isArray(n) ? n : [n])))
let song = { name: 'Blue Morning', notes: sample, bpm: 100, offset: 0 },
  selected = 0,
  abc
function pitch(n) {
  if (selected === 2) return { 36: 'F', 38: 'c', 42: 'g' }[n]
  if (selected < 2) n += 12
  const letter = [
    '=C',
    '^C',
    '=D',
    '^D',
    '=E',
    '=F',
    '^F',
    '=G',
    '^G',
    '=A',
    '^A',
    '=B',
  ][n % 12]
  const oct = Math.floor(n / 12) - 5
  return letter + (oct < 0 ? ',' : "'").repeat(Math.abs(oct))
}
// ABC accidentals reset on each note, so a sharp does not carry into later notes.
function render() {
  const track = song.notes[selected],
    narrow = innerWidth < 720
  const perLine = narrow ? 1 : 3
  const clef = ['treble', 'bass', 'perc', 'treble', 'treble'][selected]
  abc = 'X:1\nM:4/4\nL:1/8\nQ:1/4=' + song.bpm + '\nK:C clef=' + clef + '\n'
  for (let i = 0; i < track.length; i += 8) {
    let altered = new Set()
    for (let j = 0; j < 8; j++) {
      const notes = track[i + j] || []
      const keys = notes.map((n) => {
        let s = pitch(n)
        if (s.startsWith('^')) altered.add(s.slice(1))
        if (s.startsWith('=') && !altered.has(s.slice(1))) s = s.slice(1)
        return s
      })
      abc +=
        (keys.length > 1 ? '[' + keys.join('') + ']' : keys[0] || 'z') +
        (j % 2 ? ' ' : '')
    }
    abc += i + 8 >= track.length ? '|]' : '|'
    if ((i / 8 + 1) % perLine === 0) abc += '\n'
  }
  const options = {
    responsive: 'resize',
    staffwidth: narrow ? 390 : 1020,
    oneSvgPerLine: true,
  }
  if (selected < 2)
    options.tablature = [
      selected
        ? { instrument: 'violin', tuning: ['E,,', 'A,,', 'D,', 'G,'] }
        : { instrument: 'guitar' },
    ]
  ABCJS.renderAbc('notation', abc, options)
  Array.from($('tabs').children).forEach((b, i) =>
    b.setAttribute('aria-pressed', selected === i),
  )
}
matchMedia('(max-width:719px)').onchange = render
$('print').onclick = () => window.print()
$('save').onclick = () => {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([abc], { type: 'text/plain' }))
  a.download = song.name + '-' + names[selected] + '.abc'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

let ctx,
  playing = false,
  zero,
  raf,
  sources = []
const channels = names.map((name, i) => {
  const tab = document.createElement('button')
  tab.innerHTML = icon(i) + name
  tab.onclick = () => {
    selected = i
    render()
  }
  $('tabs').append(tab)
  const el = document.createElement('div')
  el.className = 'channel'
  el.innerHTML =
    name +
    '<input type="range" aria-label="' +
    name +
    ' 음량" value="75"><output>75%</output><button aria-pressed="false" aria-label="' +
    name +
    ' 솔로" title="솔로">S</button><button aria-pressed="false" aria-label="' +
    name +
    ' 음소거" title="음소거">M</button>'
  $('channels').append(el)
  const ch = { slider: el.children[0], solo: false, mute: false }
  ch.slider.oninput = updateMix
  ;['solo', 'mute'].forEach((key, j) => {
    const btn = el.children[j + 2]
    btn.onclick = () => {
      ch[key] = !ch[key]
      btn.setAttribute('aria-pressed', ch[key])
      updateMix()
    }
  })
  return ch
})
function updateMix() {
  const solo = channels.some((ch, i) => i < song.notes.length && ch.solo)
  for (const ch of channels) {
    const volume = ch.slider.value / 100
    ch.slider.nextElementSibling.textContent = ch.slider.value + '%'
    if (ch.node)
      ch.node.gain.setTargetAtTime(
        ch.mute || (solo && !ch.solo) ? 0 : volume,
        ctx.currentTime,
        0.01,
      )
  }
}
function audio() {
  if (!ctx) {
    ctx = new AudioContext()
    const limiter = ctx.createDynamicsCompressor()
    limiter.connect(ctx.destination)
    channels.forEach((ch) => {
      ch.node = ctx.createGain()
      ch.node.connect(limiter)
    })
    updateMix()
  }
  return ctx.resume()
}
const stamp = (t) =>
  Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')
function clock() {
  $('time').textContent =
    stamp(+$('seek').value) + ' / ' + stamp(+$('seek').max)
}
function stop() {
  cancelAnimationFrame(raf)
  sources.forEach((s) => s.stop())
  sources = []
  playing = false
  $('play').innerHTML = icon('play')
  $('play').ariaLabel = '재생'
}
function tick() {
  if (ctx.currentTime - zero >= +$('seek').max) {
    stop()
    $('seek').value = 0
  } else {
    $('seek').value = Math.max(0, ctx.currentTime - zero)
    raf = requestAnimationFrame(tick)
  }
  clock()
}
function synth(index) {
  const data = new Float32Array(Math.ceil($('seek').max * 16000))
  const step = (16000 * 30) / song.bpm
  song.notes[index].forEach((notes, i) => {
    const start = song.offset + Math.round(i * step)
    for (const note of notes) {
      const freq = 440 * 2 ** ((note - 69) / 12)
      for (let j = 0; j < step && start + j < data.length; j++) {
        const t = j / 16000,
          phase = 2 * Math.PI * freq * t
        let v =
          Math.sin(phase) +
          [0.45, 0.15, 0, 0.28, 0.36][index] * Math.sin(2 * phase)
        if (index === 2)
          v =
            note === 36
              ? Math.sin(400 * t - 3 * Math.exp(-80 * t))
              : Math.random() * 2 - 1
        data[start + j] +=
          0.21 *
          v *
          Math.min(1, j / 55) *
          Math.exp((-j / step) * (index === 2 ? 14 : 4))
      }
    }
  })
  return data
}
function play() {
  stop()
  audio()
  if (+$('seek').value >= +$('seek').max) $('seek').value = 0
  const mode = $('mode').value
  if (!song[mode]) song[mode] = song.notes.map((_, i) => synth(i))
  sources = channels.slice(0, song.notes.length).map((ch, i) => {
    const data = song[mode][i],
      source = ctx.createBufferSource()
    source.buffer = ctx.createBuffer(1, data.length, 16000)
    source.buffer.copyToChannel(data, 0)
    source.connect(ch.node)
    return source
  })
  const start = ctx.currentTime + 0.04
  zero = start - Number($('seek').value)
  sources.forEach((s) => s.start(start, Number($('seek').value)))
  playing = true
  $('play').innerHTML = icon('pause')
  $('play').ariaLabel = '일시 정지'
  tick()
}
$('play').onclick = () => (playing ? stop() : play())
$('mode').onchange = () => {
  if (playing) play()
}
let resume = false
$('seek').oninput = () => {
  if (playing) {
    stop()
    resume = true
  }
  clock()
}
$('seek').onchange = () => {
  if (resume) play()
  resume = false
}
function showSong() {
  stop()
  const hasVocal = song.notes.length === 5
  $('tabs').children[4].hidden = !hasVocal
  $('channels').children[4].hidden = !hasVocal
  $('channels').classList.toggle('five', hasVocal)
  updateMix()
  $('mode').options[0].disabled = !song.parts
  $('mode').value = song.parts ? 'parts' : 'score'
  $('title').textContent = song.name
  $('badge').textContent = song.parts ? '추정 악보' : '샘플'
  $('tempo').textContent = song.bpm
  $('bars').textContent = Math.ceil(song.notes[0].length / 8)
  $('seek').max = song.parts
    ? song.parts[0].length / 16000
    : (song.notes[0].length * 30) / song.bpm
  $('seek').value = 0
  clock()
  render()
}
showSong()

function status(message) {
  $('retryCapture').hidden = true
  $('status').textContent = message
}
async function decode(file) {
  const buffer = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(
    await file.arrayBuffer(),
  )
  const length = Math.min(4800000, buffer.length)
  const out = new Float32Array(length)
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const samples = buffer.getChannelData(c)
    for (let i = 0; i < length; i++)
      out[i] += samples[i] / buffer.numberOfChannels
  }
  return out
}
let busy = false
async function analyze(files, name) {
  if (busy || recorder) return
  busy = true
  stop()
  const controls = document.querySelectorAll('#intro button,#record,#engine')
  controls.forEach((el) => (el.disabled = true))
  let worker
  try {
    status('음원을 읽고 있습니다…')
    const parts = []
    for (const file of files) parts.push(file ? await decode(file) : null)
    const length = Math.max(...parts.map((a) => a?.length || 0))
    if (length < 8000) throw Error('0.5초 이상인 음원을 선택하세요.')
    const payload = {
      ai: $('engine').value !== 'fast',
      vocals: $('engine').value === 'ai',
      manual: Number($('manual').value),
    }
    if (!$('manual').checkValidity())
      throw Error('BPM은 40부터 240까지 정수로 입력하세요.')
    if (files.length === 1) {
      payload.mix = parts[0]
      status('파트별로 음원을 분리하고 있습니다…')
    } else {
      payload.tracks = parts.map((a) => {
        const track = new Float32Array(length)
        if (a) track.set(a)
        return track
      })
    }
    worker = new Worker('analyze.js')
    const result = await new Promise((resolve, reject) => {
      $('abortAnalysis').hidden = false
      $('abortAnalysis').onclick = () => reject(Error('분석을 취소했습니다.'))
      worker.onmessage = ({ data }) => {
        if (data.progress) status(data.progress)
        else if (data.error) reject(Error(data.error))
        else resolve(data)
      }
      worker.onerror = () =>
        reject(
          Error('분석기를 불러오지 못했습니다. HTTP 서버에서 열어 주세요.'),
        )
      worker.postMessage(
        payload,
        (payload.tracks || [payload.mix]).map((a) => a.buffer),
      )
    })
    song = { ...result, name }
    selected = Math.max(
      0,
      song.notes.findIndex((track) => track.some((notes) => notes.length)),
    )
    showSong()
    const method = [
      song.neuralMask
        ? song.parts.length === 5
          ? '보컬 포함 5파트 AI 분리'
          : '악기 4파트 AI 분리'
        : files.length === 1
          ? '기본 분리'
          : '파트 파일',
      song.basicPitch ? 'Basic Pitch' : '기본 채보',
    ]
    status(
      method.join(' · ') +
        ' 완료. ' +
        (song.warning || 'S로 파트를 따로 듣고 M으로 음소거하세요.'),
    )
  } catch (e) {
    status(
      e.name === 'EncodingError'
        ? '음원을 읽을 수 없습니다. 다른 파일 형식을 사용해 주세요.'
        : e.message,
    )
  } finally {
    worker?.terminate()
    $('abortAnalysis').hidden = true
    $('abortAnalysis').onclick = null
    busy = false
    controls.forEach((el) => (el.disabled = false))
  }
}
$('upload').onclick = () => $('file').click()
$('file').onchange = () => {
  const file = $('file').files[0]
  if (file) analyze([file], file.name)
  $('file').value = ''
}
$('stems').onclick = () => ($('inputs').hidden = !$('inputs').hidden)
$('inputs').innerHTML =
  '<p>같은 시점에 시작하는 파일을 선택하세요. 비워 둔 파트는 무음으로 처리합니다.</p>' +
  names
    .map((n) => '<label>' + n + ' <input type="file" accept="audio/*"></label>')
    .join('') +
  '<button class="blue">파트별 분석</button>'
$('inputs').lastChild.onclick = () => {
  const files = Array.from(
    $('inputs').querySelectorAll('input'),
    (el) => el.files[0],
  )
  if (!files.some(Boolean)) return status('파트 파일을 하나 이상 선택하세요.')
  analyze(files, files.find(Boolean).name)
}
function parseLink(value) {
  const url = new URL(value.trim())
  if (url.protocol !== 'https:' || url.username || url.password || url.port)
    throw Error()
  const host = url.hostname.replace(/^www\./, '')
  if (host === 'open.spotify.com') {
    const id = url.pathname.match(
      /^\/(?:intl-[a-z]+\/)?track\/([a-zA-Z0-9]{22})\/?$/,
    )?.[1]
    if (id) return ['Spotify', 'https://open.spotify.com/track/' + id, id]
  }
  if (
    ['youtube.com', 'music.youtube.com', 'm.youtube.com', 'youtu.be'].includes(
      host,
    )
  ) {
    const id =
      host === 'youtu.be'
        ? url.pathname.split('/')[1]
        : url.pathname === '/watch'
          ? url.searchParams.get('v')
          : url.pathname.match(/^\/(?:shorts|live|embed)\/([^/]+)/)?.[1]
    if (id && /^[\w-]{11}$/.test(id))
      return ['YouTube', 'https://www.youtube.com/watch?v=' + id, id]
  }
  throw Error()
}
let recorder, link, timer, monitor
$('sourceForm').onsubmit = (e) => {
  e.preventDefault()
  if (recorder || busy || $('record').disabled) return
  try {
    link = parseLink($('url').value)
  } catch {
    return status(
      'Spotify 곡 또는 YouTube 영상의 전체 HTTPS 링크를 확인하세요.',
    )
  }
  stop()
  status('')
  $('platform').textContent = link[0] + ' · ' + link[2]
  $('capture').hidden = false
  window.open(link[1], '_blank', 'noopener,noreferrer')
}
function finish(cancel) {
  if (!recorder) return
  document
    .querySelectorAll('#intro button')
    .forEach((el) => (el.disabled = false))
  if (cancel) recorder.ondataavailable = recorder.onstop = null
  clearInterval(timer)
  monitor?.disconnect()
  monitor = null
  $('instructions').hidden = false
  if (recorder.state !== 'inactive') recorder.stop()
  recorder.stream.getTracks().forEach((t) => t.stop())
  recorder = null
  $('record').textContent = '탭 오디오 공유'
  $('capture').hidden = true
}
$('cancel').onclick = () => {
  finish(true)
  status('')
  $('capture').hidden = true
}
function captureBlocked() {
  const policy = document.permissionsPolicy || document.featurePolicy
  return policy?.allowsFeature?.('display-capture') === false
}

function permissionFailure(error, basic) {
  const detail = error.message
    ? ' (' + error.name + ' · ' + error.message + ')'
    : ' (' + error.name + ')'
  if (captureBlocked() || /permissions? policy/i.test(error.message)) {
    return (
      '페이지 정책에서 탭 공유를 차단했습니다. Scorely를 별도 브라우저 탭에서 직접 열어 주세요. 계속 차단되면 음원 파일을 선택하세요.' +
      detail
    )
  }
  const windows = /Win/i.test(
    navigator.userAgentData?.platform || navigator.platform,
  )
  const mac = /Mac/i.test(
    navigator.userAgentData?.platform || navigator.platform,
  )
  const policyURL = /Edg\//.test(navigator.userAgent)
    ? 'edge://policy'
    : 'chrome://policy'
  const help = windows
    ? 'Windows에서 계속 거부되면 아래 탭 공유 진단을 실행하세요. 관리되는 브라우저라면 ' +
      policyURL +
      '에서 ScreenCaptureAllowed 정책을 확인하세요.'
    : mac
      ? 'Mac에서는 시스템 설정의 개인정보 보호 및 보안에서 Chrome의 화면 및 시스템 오디오 녹음 권한을 확인하세요.'
      : '브라우저와 운영체제의 화면 공유 정책을 확인하세요.'
  const retry = basic
    ? '보유한 음원 파일은 공유 권한 없이 분석할 수 있습니다.'
    : '공유를 눌렀다면 ‘기본 설정으로 다시 공유’를 시도하세요.'
  return (
    '브라우저에서 공유가 취소되거나 거부됐습니다. ' +
    retry +
    ' ' +
    help +
    ' 마이크 권한은 필요하지 않습니다.' +
    detail
  )
}

function captureFailure(error) {
  const reasons = {
    NotReadableError:
      'Chrome에서 탭을 읽을 수 없습니다. 다른 화면 공유를 종료하고 운영체제의 화면 녹음 권한을 확인한 뒤 Chrome을 다시 시작하세요.',
    InvalidStateError: 'Scorely 탭을 활성화한 뒤 공유 버튼을 다시 눌러 주세요.',
    NotFoundError:
      '공유할 탭을 찾지 못했습니다. 같은 브라우저에 음악 탭을 열어 주세요.',
    AbortError:
      '브라우저에서 공유가 중단됐습니다. 음악 탭을 새로고침하고 다시 선택하세요.',
    NotSupportedError:
      '이 브라우저에서는 탭 오디오 녹음을 지원하지 않습니다. 최신 데스크톱 Chrome이나 음원 파일을 이용하세요.',
  }
  return (
    (reasons[error.name] ||
      '브라우저에서 탭 공유를 열 수 없습니다. 데스크톱 Chrome에서 다시 시도하세요.') +
    ' (' +
    error.name +
    ')'
  )
}

function watchInput(stream) {
  try {
    audio().catch(() => {})
    monitor = ctx.createMediaStreamSource(stream)
    const analyser = ctx.createAnalyser()
    monitor.connect(analyser)
    const samples = new Float32Array(analyser.fftSize)
    return () => {
      analyser.getFloatTimeDomainData(samples)
      return samples.some((x) => Math.abs(x) > 0.0001)
    }
  } catch {
    // The input indicator is optional. Recording can still work.
    return null
  }
}

$('record').onclick = () => startCapture(false)
$('retryCapture').onclick = () => startCapture(true)
async function startCapture(basic) {
  if (recorder) return finish(false)
  if (busy) return
  if (captureBlocked())
    return status(
      permissionFailure(
        new DOMException('display-capture', 'NotAllowedError'),
        basic,
      ),
    )
  if (!navigator.mediaDevices?.getDisplayMedia || !window.MediaRecorder)
    return status(
      '탭 공유를 지원하는 데스크톱 Chrome 또는 Edge에서 HTTPS로 접속하거나 음원 파일을 선택하세요.',
    )
  let stream
  const name = $('platform').textContent
  try {
    stop()
    status('')
    $('record').disabled = true
    // Ask only on a fresh click. The basic picker can show other surfaces,
    // so require a confirmed browser tab before recording in this mode.
    stream = await navigator.mediaDevices.getDisplayMedia(
      basic
        ? { video: true, audio: true }
        : {
            video: { displaySurface: 'browser' },
            audio: true,
            selfBrowserSurface: 'exclude',
            systemAudio: 'exclude',
            monitorTypeSurfaces: 'exclude',
          },
    )
    if ($('capture').hidden || busy) return
    const video = stream.getVideoTracks()[0]
    const surface = video?.getSettings?.().displaySurface
    // Older browsers can omit displaySurface even for a working tab stream.
    if ((basic || surface) && surface !== 'browser')
      return status(
        '창이나 화면이 선택됐습니다. 공유 창의 ‘Chrome 탭’에서 ' +
          link[0] +
          ' 탭을 선택하세요.',
      )
    const track = stream.getAudioTracks().find((t) => t.readyState === 'live')
    if (!track)
      return status(
        '오디오가 전달되지 않았습니다. ‘탭 오디오 공유’를 다시 누르고 ' +
          link[0] +
          ' 탭을 선택한 다음, 공유 창 아래의 ‘탭 오디오도 공유’를 켜고 ‘공유’를 누르세요.',
      )
    const chunks = []
    const input = new MediaStream([track])
    const mimeType = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(
      (t) => MediaRecorder.isTypeSupported?.(t),
    )
    const rec = new MediaRecorder(input, mimeType ? { mimeType } : undefined)
    rec.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data)
    }
    rec.onerror = (event) => {
      if (recorder !== rec) return
      finish(true)
      $('capture').hidden = false
      status(
        '탭 오디오 녹음이 중단됐습니다. 음악 탭을 다시 선택하세요. (' +
          (event.error?.name || 'MediaRecorder') +
          ')',
      )
    }
    rec.onstop = () => {
      if (recorder === rec) finish(false)
      if (!chunks.length) {
        $('capture').hidden = false
        return status(
          '녹음된 소리가 없습니다. 공유 후 곡을 재생하고 잠시 기다려 주세요.',
        )
      }
      analyze([new Blob(chunks, { type: rec.mimeType })], name)
    }
    rec.start(1000)
    recorder = rec
    document
      .querySelectorAll('#intro button')
      .forEach((el) => (el.disabled = true))
    stream.getVideoTracks().forEach((t) => t.stop())
    const signal = watchInput(input)
    const start = Date.now()
    let heard = false
    $('instructions').hidden = true
    $('record').textContent = '채보하기 · 0:00'
    status(
      '공유 중 · ' +
        link[0] +
        ' 탭에서 곡을 재생하고 원하는 구간이 끝나면 ‘채보하기’를 누르세요. 최대 5분까지 녹음합니다.',
    )
    timer = setInterval(() => {
      const seconds = (Date.now() - start) / 1000
      $('record').textContent = '채보하기 · ' + stamp(seconds)
      if (signal && !heard && ctx.state === 'running') {
        if (signal()) {
          heard = true
          status(
            '소리 입력 확인 · 원하는 구간이 끝나면 ‘채보하기’를 누르세요. 최대 5분까지 녹음합니다.',
          )
        } else if (seconds >= 5 && seconds < 6) {
          status(
            '공유 중이지만 아직 소리가 없습니다. ' +
              link[0] +
              ' 탭에서 재생과 음소거를 확인하세요. 보호된 콘텐츠는 녹음되지 않을 수 있습니다.',
          )
        }
      }
      if (seconds >= 300) finish(false)
    }, 500)
  } catch (error) {
    if ($('capture').hidden) return
    if (!stream && error.name === 'NotAllowedError') {
      status(permissionFailure(error, basic))
      $('retryCapture').hidden =
        captureBlocked() || /permissions? policy/i.test(error.message)
      return
    }
    status(
      stream
        ? '탭은 연결됐지만 오디오 녹음을 시작할 수 없습니다. Chrome을 업데이트하거나 음원 파일을 선택하세요. (' +
            error.name +
            ')'
        : captureFailure(error),
    )
  } finally {
    if (!recorder) stream?.getTracks().forEach((t) => t.stop())
    $('record').disabled = false
  }
}
