import type { Locator, Page } from '@playwright/test'
import type { TextBoxFormData } from '../types/form-data'
import { expect } from '@playwright/test'
import { BasePage } from './base.page'

export class TextBoxPage extends BasePage {
  constructor(page: Page) {
    super(page, '/text-box')
  }

  // Locators
  fullNameInput = this.page.locator('#userName')
  emailInput = this.page.locator('#userEmail')
  currentAddressInput = this.page.locator('#currentAddress')
  permanentAddressInput = this.page.locator('#permanentAddress')
  submitButton = this.page.getByRole('button', { name: 'Submit' })
  outputPanel = this.page.locator('#output')
  submittedName = this.page.locator('#name')
  submittedEmail = this.page.locator('#email')
  submittedCurrentAddress = this.page.locator('p#currentAddress')
  submittedPermanentAddress = this.page.locator('p#permanentAddress')

  // Actions
  async fillForm(data: TextBoxFormData) {
    await this.fullNameInput.fill(data.fullName)
    await this.emailInput.fill(data.email)
    await this.currentAddressInput.fill(data.currentAddress)
    await this.permanentAddressInput.fill(data.permanentAddress)
  }

  async submit() {
    await this.submitButton.click()
  }

  async submitWithFallback() {
    try {
      await this.submit()
    }
    catch {
      await this.submitButton.evaluate((button: HTMLButtonElement) => button.click())
    }
  }

  async expectSubmittedValues(data: TextBoxFormData) {
    await expect(this.outputPanel).toBeVisible()
    await expect(this.submittedName).toContainText(data.fullName)
    await expect(this.submittedEmail).toContainText(data.email)
    await expect(this.submittedCurrentAddress).toContainText(data.currentAddress)
    await expect(this.submittedPermanentAddress).toContainText(data.permanentAddress)
  }

  submittedValueRow(id: string): Locator {
    return this.outputPanel.locator(`#${id}`)
  }
}
