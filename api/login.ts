import {http} from "../utils/http";

export const login = (data: { code: string }) => {
  return http.request<{token: string}>({
    url: '/auth/login',
    method: 'POST',
    data
  })
}