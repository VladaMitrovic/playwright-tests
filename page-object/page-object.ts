import type { Page } from '@playwright/test'
import { AutomationPracticeFormPage } from './pages/automation-practice-form.page'
import { TextBoxPage } from './pages/text-box.page'

export class PageObject {
  page: Page
  automationPracticeForm: AutomationPracticeFormPage
  textBoxForm: TextBoxPage

  constructor(page: Page) {
    this.page = page

    // Initialize all page objects
    this.automationPracticeForm = new AutomationPracticeFormPage(this.page)
    this.textBoxForm = new TextBoxPage(this.page)
  }
}
