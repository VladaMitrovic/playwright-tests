export interface PracticeFormData {
  firstName: string
  lastName: string
  email: string
  mobile: string
  currentAddress: string
  gender: 'Male' | 'Female' | 'Other'
  hobbies?: string[]
}

export interface TextBoxFormData {
  fullName: string
  email: string
  currentAddress: string
  permanentAddress: string
}
