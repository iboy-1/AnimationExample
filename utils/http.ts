import type {
  ResponseData,
  RequestConfig,
  PendingRequest,
  RequestInterceptor,
  ResponseInterceptor
} from './types/httpType';
import config from '../config/baseUrl';
import { AuthService } from "./auth";

class MyRequest {
  private isRefreshing = false; // 锁：是否正在刷新 Token
  private requestsQueue: PendingRequest[] = [];

  private interceptors: {
    request: RequestInterceptor;
    // response: ResponseInterceptor;
  } = {
      request: async (options) => {
        const { baseURL } = config;
        const url = baseURL + options.url;
        const token = await AuthService.getToken();
        options.header = {
          ...options.header,
          Authorization: `Bearer ${token}`,
        };
        return {
          ...options,
          url
        };
      },
      // response: async (response): Promise<void> => {}
    }

  constructor() {
  }

  async request<T>(options: RequestConfig): Promise<T> {
    const requestOptions = await this.interceptors.request(options);
    return new Promise((resolve, reject) => {
      if (requestOptions.showLoading) wx.showLoading({ title: '请求中' });
      wx.request({
        ...requestOptions,
        success: (res) => {
          // 这里强制转换类型，并根据业务逻辑剥离外壳
          const response = res.data as ResponseData<T>;
          if (response.code === 200) {
            // this.interceptors.response(response);
            resolve(response.data);
          } else {
            if (response.code === 401) {
              this.handle401Error(options, resolve, reject);
            } else {
              reject(response);
            }
          }
        },
        fail: (err) => reject(err),
        complete: () => {
          if (requestOptions.showLoading) wx.hideLoading();
        }
      })
    })
  }

  private async handle401Error(options: RequestConfig, resolve: any, reject: any) {
    this.requestsQueue.push({
      config: options,
      resolve,
      reject
    });
    if (this.isRefreshing) return;

    this.isRefreshing = true;
    try {
      await AuthService.executeLogin();
      const pendingQueue = [...this.requestsQueue];
      this.requestsQueue = [];
      pendingQueue.forEach((pendingRequest) => {
        this.request(pendingRequest.config).then(pendingRequest.resolve).catch(pendingRequest.reject);
      });
    } catch (e) {
      const pendingQueue = [...this.requestsQueue];
      this.requestsQueue = [];
      pendingQueue.forEach((pendingRequest) => {
        pendingRequest.reject(e);
      });
    } finally {
      this.isRefreshing = false;
    }
  }
}

export const http = new MyRequest();