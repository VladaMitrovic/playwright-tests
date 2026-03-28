import type { Page, TestInfo } from '@playwright/test'

export class ExtendedTestInfo {
  readonly testInfo: TestInfo

  constructor(testInfo: TestInfo) {
    this.testInfo = testInfo
  }

  attach(type: string, description: string) {
    this.testInfo.annotations.push({ type, description })
    return this
  }

  async attachText(name: string, body: string) {
    await this.testInfo.attach(name, {
      body,
      contentType: 'text/plain',
    })
    return this
  }

  async attachJson(name: string, payload: unknown) {
    await this.testInfo.attach(name, {
      body: JSON.stringify(payload, null, 2),
      contentType: 'application/json',
    })
    return this
  }

  async attachScreenshot(page: Page, name: string) {
    await this.testInfo.attach(name, {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    })
    return this
  }

  skip(reason: string): ExtendedTestInfo {
    this.testInfo.skip(true, reason)
    return this
  }

  skipIf(condition: boolean, reason: string): ExtendedTestInfo {
    this.testInfo.skip(condition, reason)
    return this
  }

  skipBrowser(browserName: 'chromium' | 'firefox' | 'webkit') {
    this.skipIf(this.testInfo.project.name === browserName, `Won't run on ${browserName}`)
  }
}
