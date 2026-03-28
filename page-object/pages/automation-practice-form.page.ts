import type { Locator, Page } from '@playwright/test'
import type { PracticeFormData } from '../types/form-data'
import { expect } from '@playwright/test'
import { BasePage } from './base.page'

export class AutomationPracticeFormPage extends BasePage {
  constructor(page: Page) {
    super(page, '/automation-practice-form')
  }

  // Locators
  firstNameInput = this.page.getByRole('textbox', { name: 'First Name' })
  lastNameInput = this.page.getByRole('textbox', { name: 'Last Name' })
  emailInput = this.page.locator('#userEmail')
  mobileInput = this.page.locator('#userNumber')
  currentAddressInput = this.page.locator('#currentAddress')
  submitButton = this.page.getByRole('button', { name: 'Submit' })
  modalTitle = this.page.locator('#example-modal-sizes-title-lg')
  resultsTable = this.page.locator('.table-responsive')

  // Actions
  async fillRequiredFields(data: PracticeFormData) {
    await this.firstNameInput.fill(data.firstName)
    await this.lastNameInput.fill(data.lastName)
    await this.emailInput.fill(data.email)
    await this.selectGender(data.gender)
    await this.mobileInput.fill(data.mobile)
    await this.currentAddressInput.fill(data.currentAddress)
    await this.selectHobbies(data.hobbies ?? ['Reading'])
  }

  async selectGender(gender: PracticeFormData['gender']) {
    await this.page.getByText(gender, { exact: true }).click()
  }

  async selectHobbies(hobbies: string[]) {
    for (const hobby of hobbies)
      await this.page.getByText(hobby, { exact: true }).click()
  }

  async submit() {
    await this.submitButton.click()
  }

  async expectSuccessfulSubmission(data: PracticeFormData) {
    await expect(this.modalTitle).toBeVisible()
    await expect(this.resultValueFor('Student Name')).toHaveText(`${data.firstName} ${data.lastName}`)
    await expect(this.resultValueFor('Student Email')).toHaveText(data.email)
    await expect(this.resultValueFor('Gender')).toHaveText(data.gender)
    await expect(this.resultValueFor('Mobile')).toHaveText(data.mobile)
    await expect(this.resultValueFor('Address')).toHaveText(data.currentAddress)
  }

  async expectSubmissionBlocked() {
    await expect(this.modalTitle).not.toBeVisible()
  }

  async expectEmailToBeInvalid() {
    const emailValidity = await this.emailInput.evaluate((input: HTMLInputElement) => ({
      patternMismatch: input.validity.patternMismatch,
      valid: input.validity.valid,
    }))

    expect(emailValidity.patternMismatch).toBeTruthy()
    expect(emailValidity.valid).toBeFalsy()
  }

  async expectRequiredFieldsToBeInvalid() {
    const firstNameValidity = await this.firstNameInput.evaluate((input: HTMLInputElement) => ({
      valueMissing: input.validity.valueMissing,
      valid: input.validity.valid,
    }))
    const lastNameValidity = await this.lastNameInput.evaluate((input: HTMLInputElement) => ({
      valueMissing: input.validity.valueMissing,
      valid: input.validity.valid,
    }))
    const mobileValidity = await this.mobileInput.evaluate((input: HTMLInputElement) => ({
      valueMissing: input.validity.valueMissing,
      valid: input.validity.valid,
    }))

    expect(firstNameValidity.valueMissing).toBeTruthy()
    expect(firstNameValidity.valid).toBeFalsy()
    expect(lastNameValidity.valueMissing).toBeTruthy()
    expect(lastNameValidity.valid).toBeFalsy()
    expect(mobileValidity.valueMissing).toBeTruthy()
    expect(mobileValidity.valid).toBeFalsy()
  }

  resultValueFor(label: string): Locator {
    return this.resultsTable.locator('tbody tr', {
      has: this.page.getByRole('cell', { name: label, exact: true }),
    }).locator('td').nth(1)
  }
}
