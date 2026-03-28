import { textBoxFormData } from '../data/default.data'
import { test } from '../utils/extended-test-fixtures'

test.describe('Task 4 - Text Box form', () => {
  test('fills all fields and validates the submitted values', async ({ po }) => {
    await po.textBoxForm.navigateToPage()
    await po.textBoxForm.fillForm(textBoxFormData)
    await po.textBoxForm.submitWithFallback()
    await po.textBoxForm.expectSubmittedValues(textBoxFormData)
  })
})
