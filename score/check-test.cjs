const { chromium } = require('../games/mecha-rex/node_modules/playwright-core')
const assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/chromium',
    ignoreDefaultArgs: ['--mute-audio'],
    args: [
      '--auto-select-tab-capture-source-by-title=Scorely Test',
      '--auto-accept-this-tab-capture',
    ],
  })
  try {
    const p = await browser.newPage({ userAgent: 'Windows Edg/120' })
    p.setDefaultTimeout(10000)
    await p.goto(
      new URL(
        'check.html',
        process.env.SCORE_URL || 'http://localhost:8031/score/',
      ).href,
    )
    await p.evaluate(() => {
      const capture = navigator.mediaDevices.getDisplayMedia.bind(
        navigator.mediaDevices,
      )
      navigator.mediaDevices.getDisplayMedia = async (options) => {
        window.captured = await capture(options)
        return window.captured
      }
    })
    async function test(expected) {
      await p.click('#run')
      await p.waitForFunction(() => !document.getElementById('run').disabled)
      assert.match(await p.textContent('#result'), expected)
      assert(
        await p.evaluate(() =>
          window.captured.getTracks().every((t) => t.readyState === 'ended'),
        ),
      )
    }
    await test(/테스트음 확인/)
    await p.check('#videoOnly')
    await test(/탭 공유 허용/)
    await p.evaluate(() => {
      navigator.mediaDevices.getDisplayMedia = async () => {
        throw new DOMException('Permission denied', 'NotAllowedError')
      }
    })
    await test(/edge:\/\/policy/)
    await p.uncheck('#videoOnly')
    await test(/오디오 없이/)
    console.log('Tab diagnosis, stream release and Edge denial guidance passed')
  } finally {
    await browser.close()
  }
})()
