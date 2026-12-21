// Run from score/ after train.py. Compare note events on the same mixtures.
const fs = require('node:fs')
const { chromium } = require('../games/mecha-rex/node_modules/playwright-core')
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/chromium',
  })
  try {
    const page = await browser.newPage()
    await page.goto(process.env.SCORE_URL || 'http://localhost:8031/score/')
    const totals = [false, true].map(() =>
      Array.from({ length: 4 }, () => ({ tp: 0, fp: 0, fn: 0 })),
    )
    for (let i = 0; i < 10; i++) {
      const path = 'node_modules/evaluation/vocals-' + i
      const truth = JSON.parse(fs.readFileSync(path + '.json'))
      const bytes = fs.readFileSync(path + '.raw')
      const samples = new Float32Array(
        bytes.buffer,
        bytes.byteOffset,
        bytes.byteLength / 4,
      )
      const mix = samples.slice(0, 32000)
      for (let j = mix.length; j < samples.length; j++)
        mix[j % 32000] += samples[j]
      const results = await page.evaluate(
        async (raw) =>
          Promise.all(
            [false, true].map(async (vocals) => {
              const worker = new Worker('analyze.js')
              try {
                const data = await new Promise((resolve, reject) => {
                  worker.onerror = reject
                  worker.onmessage = ({ data }) => {
                    if (!data.progress) resolve(data)
                  }
                  worker.postMessage({
                    mix: Float32Array.from(raw),
                    manual: 120,
                    ai: true,
                    vocals,
                  })
                })
                if (
                  data.warning ||
                  !data.basicPitch ||
                  data.parts.length !== (vocals ? 5 : 4)
                )
                  throw Error(data.warning || data.error || 'Model failed')
                return data.notes
              } finally {
                worker.terminate()
              }
            }),
          ),
        Array.from(mix),
      )
      results.forEach((notes, mode) =>
        truth.forEach((track, p) =>
          track.forEach((expected, t) => {
            const actual = notes[p][t] || []
            const count = totals[mode][p]
            count.tp += actual.filter((n) => expected.includes(n)).length
            count.fp += actual.filter((n) => !expected.includes(n)).length
            count.fn += expected.filter((n) => !actual.includes(n)).length
          }),
        ),
      )
      console.log(
        i + 1,
        totals.map((row) =>
          row.map(({ tp, fp, fn }) =>
            ((2 * tp) / (2 * tp + fp + fn)).toFixed(3),
          ),
        ),
      )
    }
    console.log(totals)
  } finally {
    await browser.close()
  }
})()
