const fs = require('fs'),
  vm = require('vm')
const c = {}
vm.createContext(c)
vm.runInContext(
  fs.readFileSync('analyze.js', 'utf8') + fs.readFileSync('neural.js', 'utf8'),
  c,
)
const mask = c.createMask(JSON.parse(fs.readFileSync('ai/mask.json')))
for (const ai of [null, mask]) {
  const score = [0, 0, 0, 0]
  for (let i = 0; i < 10; i++) {
    const bytes = fs.readFileSync(
      'node_modules/evaluation/ensemble-' + i + '.raw',
    )
    const a = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4)
    const mix = a
      .slice(0, 32000)
      .map((x, j) => x + a[32000 + j] + a[64000 + j] + a[96000 + j])
    const parts = c.separate(mix, ai, () => {})
    parts.forEach((part, p) => {
      let ref = 0,
        err = 0
      part.forEach((x, j) => {
        let y = a[p * 32000 + j]
        ref += y * y
        err += (y - x) ** 2
      })
      score[p] += Math.log10(ref / err)
    })
  }
  console.log(ai ? 'AI' : 'DSP', score)
}
