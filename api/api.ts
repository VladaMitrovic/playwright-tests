import type { APIRequestContext } from '@playwright/test'
import { API_BASE_URL } from '../playwright.config'

export class Api {
  request: APIRequestContext

  constructor(request: APIRequestContext) {
    this.request = request
  }

  async getPosts() {
    return await this.request.get(`${API_BASE_URL}/posts`)
  }
}
