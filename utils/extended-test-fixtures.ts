import { test as pwTest } from '@playwright/test'
import { Api } from '../api/api'
import { PageObject } from '../page-object/page-object'
import { ExtendedTestInfo } from './extended-test-info'

export { expect } from '@playwright/test'
export const test = pwTest.extend<{
  info: ExtendedTestInfo
  po: PageObject
  api: Api
}>({
  // eslint-disable-next-line no-empty-pattern
  info: async ({ }, use, testInfo) => await use(new ExtendedTestInfo(testInfo)),
  po: async ({ page }, use) => {
    const pageErrors: string[] = []
    const consoleErrors: string[] = []

    page.on('pageerror', (error) => {
      pageErrors.push(error.message)
    })
    page.on('console', (message) => {
      if (message.type() === 'error')
        consoleErrors.push(message.text())
    })

    const pageObject = new PageObject(page)
    await use(pageObject)

    if (test.info().status !== test.info().expectedStatus) {
      const info = new ExtendedTestInfo(test.info())
      await info.attachText('failure-url', page.url())

      if (consoleErrors.length > 0)
        await info.attachJson('console-errors', consoleErrors)

      if (pageErrors.length > 0)
        await info.attachJson('page-errors', pageErrors)

      await info.attachScreenshot(page, 'failure-screenshot')
    }

    await page.close()
  },
  api: async ({ request }, use) => {
    const apiObject = new Api(request)
    await use(apiObject)
  },
})
