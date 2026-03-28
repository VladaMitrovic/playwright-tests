import type { PracticeFormData, TextBoxFormData } from '../page-object/types/form-data'

export const textBoxFormData: TextBoxFormData = {
  fullName: 'Alex Example',
  email: 'alex@example.com',
  currentAddress: '221B Baker Street',
  permanentAddress: '742 Evergreen Terrace',
}

export const invalidEmailPracticeFormData: PracticeFormData = {
  firstName: 'Jamie',
  lastName: 'Tester',
  email: 'invalid-email',
  gender: 'Female',
  mobile: '1234567890',
  currentAddress: '10 Main Street',
}

export const validPracticeFormData: PracticeFormData = {
  firstName: 'Jamie',
  lastName: 'Tester',
  email: 'jamie.tester@example.com',
  gender: 'Female',
  mobile: '1234567890',
  currentAddress: '10 Main Street',
  hobbies: ['Reading'],
}
