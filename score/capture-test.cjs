// Local tab only. The YouTube link is parsed without contacting YouTube.
const { chromium } = require('../games/mecha-rex/node_modules/playwright-core')
const assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/chromium',
    ignoreDefaultArgs: ['--mute-audio'],
    args: [
      '--auto-select-tab-capture-source-by-title=ScorelyTestTone',
      '--autoplay-policy=no-user-gesture-required',
    ],
  })
  try {
    const context = await browser.newContext()
    const p = await context.newPage()
    p.setDefaultTimeout(12000)
    await p.goto(process.env.SCORE_URL || 'http://localhost:8031/score/')
    await p.evaluate(() => {
      window.open = (url) => {
        window.openedURL = url
      }
    })
    await p.selectOption('#engine', 'fast')
    await p.fill('#url', 'https://youtu.be/NbKH4iZqq1Y')
    await p.click('#sourceForm button')
    assert.equal(
      await p.evaluate(() => window.openedURL),
      'https://www.youtube.com/watch?v=NbKH4iZqq1Y',
    )
    const other = await context.newPage()
    await other.setContent(
      '<title>ScorelyTestTone</title><script>const audio=new AudioContext(),tone=audio.createOscillator();tone.connect(audio.destination);tone.start()</script>',
    )
    await other.click('body')
    await p.bringToFront()
    for (const [scenario, expected] of [
      ['denied', 'NotAllowedError'],
      ['window', '창이나 화면'],
      ['silent', '오디오가 전달되지'],
      ['unknown', '소리 입력 확인'],
    ]) {
      await p.evaluate((s) => {
        navigator.mediaDevices.getDisplayMedia = async () => {
          if (s === 'denied')
            throw new DOMException('denied', 'NotAllowedError')
          const video = document
            .querySelector('canvas')
            .captureStream()
            .getVideoTracks()[0]
          video.getSettings = () =>
            s === 'unknown'
              ? {}
              : { displaySurface: s === 'window' ? 'window' : 'browser' }
          const stream = new MediaStream([video])
          if (s === 'unknown') {
            const destination = ctx.createMediaStreamDestination()
            const tone = ctx.createOscillator()
            tone.connect(destination)
            tone.start()
            tone.stop(ctx.currentTime + 5)
            stream.addTrack(destination.stream.getAudioTracks()[0])
          }
          return stream
        }
        if (s === 'unknown') audio()
      }, scenario)
      await p.click('#record')
      await p.waitForFunction(
        (text) => document.getElementById('status').textContent.includes(text),
        expected,
      )
    }
    await p.click('#cancel')
    await p.evaluate(() => {
      delete navigator.mediaDevices.getDisplayMedia
    })
    await p.click('#sourceForm button')
    await p.click('#record')
    await p.waitForFunction(() =>
      document.getElementById('status').textContent.includes('소리 입력 확인'),
    )
    await p.waitForTimeout(1200)
    await p.click('#record')
    await p.waitForFunction(() => song.name === 'YouTube · NbKH4iZqq1Y')
    assert(
      await p.evaluate(() =>
        song.notes.some((part) => part.some((row) => row.includes(69))),
      ),
    )
    console.log(
      'Tab audio capture, error handling, retry and 440 Hz transcription passed',
    )
  } finally {
    await browser.close()
  }
})()
