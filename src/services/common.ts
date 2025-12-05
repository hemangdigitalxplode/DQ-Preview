import { ApiError, ApiOptions } from '@/utils/type'

export class ApiClient {
  constructor(private baseUrl?: string) {}

  private getBaseUrl() {
    if (typeof window === 'undefined') {
      return (
        this.baseUrl ??
        process.env.API_URL ??
        process.env.NEXT_PUBLIC_API_URL ??
        ''
      )
    }
    return this.baseUrl ?? process.env.NEXT_PUBLIC_API_URL ?? ''
  }

  private toQueryString(query?: ApiOptions['query']) {
    if (!query) return ''
    const params = new URLSearchParams()
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) params.append(key, String(value))
    })
    const q = params.toString()
    return q ? `?${q}` : ''
  }

  async request<TResponse = unknown, TBody = unknown>(
    opts: ApiOptions<TBody>,
  ): Promise<TResponse> {
    const url = `${this.getBaseUrl()}${opts.path}${this.toQueryString(opts.query)}`

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...opts.headers,
    }

    const response = await fetch(url, {
      method: opts.method ?? 'GET',
      headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    })

    if (!response.ok) {
      let details: Record<string, unknown> | string | null = null

      try {
        details = await response.json()
      } catch {
        try {
          details = await response.text()
        } catch {
          details = null
        }
      }

      const message =
        typeof details === 'object' && details && 'message' in details
          ? String((details as { message: unknown }).message)
          : response.statusText

      const error: ApiError = {
        status: response.status,
        message,
        details,
      }

      throw error
    }

    if (response.status === 204) return undefined as TResponse
    const data = (await response.json()) as TResponse
    return data
  }

  get<T = unknown>(path: string, query?: ApiOptions['query']) {
    return this.request<T>({ method: 'GET', path, query })
  }

  post<T = unknown, B = unknown>(path: string, body?: B) {
    return this.request<T, B>({ method: 'POST', path, body })
  }

  put<T = unknown, B = unknown>(path: string, body?: B) {
    return this.request<T, B>({ method: 'PUT', path, body })
  }

  patch<T = unknown, B = unknown>(path: string, body?: B) {
    return this.request<T, B>({ method: 'PATCH', path, body })
  }

  delete<T = unknown>(path: string) {
    return this.request<T>({ method: 'DELETE', path })
  }
}

export const api = new ApiClient()
