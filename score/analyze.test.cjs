// Run with node --test score/analyze.test.cjs
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const worker = {}
vm.runInNewContext(fs.readFileSync(__dirname + '/analyze.js', 'utf8'), worker)
function analyze(data) {
  let result
  worker.postMessage = (msg) => {
    result = msg
  }
  worker.onmessage({ data })
  return result
}
function tone(hz) {
  return Float32Array.from(
    { length: 32000 },
    (_, i) => 0.2 * Math.sin((2 * Math.PI * hz * i) / 16000),
  )
}
test('all four stems sum to the input, including the edges', () => {
  const bass = tone(82.41)
  const mix = tone(440).map((v, i) => v + bass[i])
  const { parts } = analyze({ mix })
  assert.equal(parts.length, 4)
  assert(
    mix.every(
      (v, i) => Math.abs(v - parts.reduce((s, a) => s + a[i], 0)) < 1e-5,
    ),
  )
  assert(parts[1].some((v) => Math.abs(v) > 0.12))
})
test('individual tracks retain pitches, silence and the specified tempo', () => {
  const { notes, bpm } = analyze({
    tracks: [tone(330), tone(82.41), tone(0), tone(440)],
    manual: 120,
  })
  assert.equal(bpm, 120)
  assert.equal(notes[0].length, 8)
  assert.equal(notes[0][2][0], 64)
  assert.equal(notes[1][2][0], 40)
  assert(notes[2].every((row) => row.length === 0))
  assert.equal(notes[3][2][0], 69)
})
test('silence produces a useful error', () => {
  assert.match(analyze({ mix: tone(0) }).error, /소리/)
})
for (const [count, file] of [
  [4, 'mask'],
  [5, 'vocal-mask'],
])
  test('AI mask reconstructs the input from ' + count + ' parts', () => {
    vm.runInNewContext(
      fs.readFileSync(__dirname + '/neural.js', 'utf8'),
      worker,
    )
    const mask = worker.createMask(require('./ai/' + file + '.json'))
    const mix = tone(110).slice(0, 4096)
    const parts = worker.separate(mix, mask, () => {})
    assert.equal(parts.length, count)
    assert(parts.every((part) => part.some((x) => Math.abs(x) > 1e-6)))
    assert(
      mix.every(
        (v, i) => Math.abs(v - parts.reduce((s, a) => s + a[i], 0)) < 1e-5,
      ),
    )
  })
