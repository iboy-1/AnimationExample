import {http} from "../utils/http";

export const getBargainSessionAPI = (data: { campaignId: string }) => {
  return http.request<any>({
    url: '/bargain/entry',
    method: 'GET',
    data
  })
}