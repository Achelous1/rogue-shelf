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
    const url = process.env.SCORE_URL || 'http://localhost:8031/score/'
    await p.route(url, async (route) => {
      const response = await route.fetch()
      await route.fulfill({
        response,
        headers: {
          ...response.headers(),
          'permissions-policy': 'display-capture=()',
        },
      })
    })
    await p.goto(url)
    await p.evaluate(() => {
      window.open = () => {}
    })
    await p.fill('#url', 'https://youtu.be/NbKH4iZqq1Y')
    await p.click('#sourceForm button')
    await p.click('#record')
    assert.match(await p.textContent('#status'), /페이지 정책/)
    assert.equal(await p.isVisible('#retryCapture'), false)
    await p.unroute(url)
    await p.goto(url)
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
      ['screen', '창이나 화면'],
      ['window', '창이나 화면'],
      ['silent', '오디오가 전달되지'],
      ['unknown', '소리 입력 확인'],
    ]) {
      await p.evaluate((s) => {
        navigator.mediaDevices.getDisplayMedia = async (options) => {
          window.options = options
          if (s === 'denied')
            throw new DOMException('denied', 'NotAllowedError')
          const video = document
            .querySelector('canvas')
            .captureStream()
            .getVideoTracks()[0]
          video.getSettings = () =>
            s === 'unknown'
              ? {}
              : {
                  displaySurface:
                    s === 'screen'
                      ? 'monitor'
                      : s === 'window'
                        ? 'window'
                        : 'browser',
                }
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
      await p.click(scenario === 'screen' ? '#retryCapture' : '#record')
      if (scenario === 'screen')
        assert.deepEqual(await p.evaluate(() => window.options), {
          video: true,
          audio: true,
        })
      await p.waitForFunction(
        (text) => document.getElementById('status').textContent.includes(text),
        expected,
      )
    }
    await p.click('#cancel')
    await p.evaluate(() => {
      Object.defineProperty(navigator, 'platform', { value: 'Win32' })
      Object.defineProperty(navigator, 'userAgentData', {
        value: { platform: 'Windows' },
      })
      navigator.mediaDevices.getDisplayMedia = async () => {
        throw new DOMException('Permission denied by system', 'NotAllowedError')
      }
    })
    await p.click('#sourceForm button')
    await p.click('#record')
    assert.match(
      await p.textContent('#status'),
      /Windows.*Permission denied by system/,
    )
    await p.evaluate(() => {
      delete navigator.mediaDevices.getDisplayMedia
    })
    await p.click('#retryCapture')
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
