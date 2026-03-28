import { expect, test } from '../utils/extended-test-fixtures'

test.describe('Task 6 - Posts API', () => {
  test('returns a successful list of posts', async ({ api }) => {
    const response = await api.getPosts()

    expect(response.status()).toBe(200)

    const body = await response.json()
    expect(Array.isArray(body)).toBeTruthy()
    expect(body[0]).toHaveProperty('id')
  })
})
