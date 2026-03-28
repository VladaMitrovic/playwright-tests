import { invalidEmailPracticeFormData, validPracticeFormData } from '../data/default.data'
import { test } from '../utils/extended-test-fixtures'

test.describe('Task 5 - Practice Form', () => {
  test('submits the form with valid required data', async ({ po }) => {
    await po.automationPracticeForm.navigateToPage()
    await po.automationPracticeForm.fillRequiredFields(validPracticeFormData)
    await po.automationPracticeForm.submit()
    await po.automationPracticeForm.expectSuccessfulSubmission(validPracticeFormData)
  })

  test('shows invalid state for malformed email', async ({ po }) => {
    await po.automationPracticeForm.navigateToPage()
    await po.automationPracticeForm.fillRequiredFields(invalidEmailPracticeFormData)

    await po.automationPracticeForm.submit()
    await po.automationPracticeForm.expectSubmissionBlocked()
    await po.automationPracticeForm.expectEmailToBeInvalid()
  })

  test('shows invalid state when required fields are missing', async ({ po }) => {
    await po.automationPracticeForm.navigateToPage()
    await po.automationPracticeForm.submit()

    await po.automationPracticeForm.expectSubmissionBlocked()
    await po.automationPracticeForm.expectRequiredFieldsToBeInvalid()
  })
})
