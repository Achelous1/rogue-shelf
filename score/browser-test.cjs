const { chromium } = require('../games/mecha-rex/node_modules/playwright-core')
;(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium' })
  try {
    const p = await b.newPage()
    p.on('console', (m) => console.log(m.text().slice(0, 200)))
    await p.goto(process.env.SCORE_URL || 'http://localhost:8031/score/')
    await p.getByRole('button', { name: '보컬', exact: true }).click()
    await p.waitForSelector('#notation svg')
    await p.getByLabel('보컬 솔로').click()
    await p.getByLabel('보컬 음량').fill('44')
    await p.click('#play')
    await p.waitForFunction(() =>
      channels.every(
        (c, i) => Math.round(c.node.gain.value * 100) === (i === 4 ? 44 : 0),
      ),
    )
    await p.getByLabel('보컬 음소거').click()
    await p.waitForFunction(() => channels[4].node.gain.value < 0.001)
    await p.click('#play')
    console.log(
      await p.evaluate(async () => {
        const results = []
        for (let ai of [false, true]) {
          const worker = new Worker('analyze.js')
          const pitches = [
            [52, 54, 57, 59, 62, 64, 67, 69],
            [33, 35, 36, 38, 40, 41, 43, 45],
            [],
            [48, 50, 52, 55, 57, 59, 60, 62],
          ]
          const tracks = pitches.map((row, p) =>
            Float32Array.from({ length: 64000 }, (_, i) => {
              let n = row[Math.floor(i / 8000)]
              if (!n) return 0
              const t = (i % 8000) / 16000
              const phase = t * 2 * Math.PI * 440 * 2 ** ((n - 69) / 12)
              return (
                0.15 *
                Math.exp(-t * 3) *
                (0.8 * Math.sin(phase) +
                  0.95 * Math.sin(2 * phase) +
                  0.3 * Math.sin(3 * phase) +
                  0.18 * Math.sin(4 * phase))
              )
            }),
          )
          const start = performance.now()
          const data = await new Promise((resolve, reject) => {
            worker.onerror = reject
            worker.onmessage = (e) => {
              if (!e.data.progress) resolve(e.data)
            }
            worker.postMessage({ tracks, manual: 120, ai })
          })
          worker.terminate()
          let hit = 0
          data.notes.forEach((track, p) =>
            track.forEach((a, i) => {
              if (a.includes(pitches[p][Math.floor(i / 2)])) hit++
            }),
          )
          const total = data.notes.flat(2).length
          if (
            ai &&
            (!data.basicPitch || data.warning || hit !== 48 || total !== 48)
          )
            throw Error(
              'Unexpected transcription ' + JSON.stringify(data.notes),
            )
          results.push({ ai, hit, total, ms: performance.now() - start })
        }
        const worker = new Worker('analyze.js')
        const mix = Float32Array.from(
          { length: 16000 },
          (_, i) => 0.3 * Math.sin((2 * Math.PI * 220 * i) / 16000),
        )
        const data = await new Promise((resolve, reject) => {
          worker.onerror = reject
          worker.onmessage = (e) => {
            if (!e.data.progress) resolve(e.data)
          }
          worker.postMessage({ mix, manual: 120, ai: true })
        })
        worker.terminate()
        if (
          !data.neuralMask ||
          !data.basicPitch ||
          data.warning ||
          data.parts.length !== 5 ||
          data.notes[4].length !== 4
        )
          throw Error(data.error || data.warning || 'Missing AI model')
        return results
      }),
    )
  } finally {
    await b.close()
  }
})()
