import type {ResponseData, RequestConfig, PendingRequest} from './types/httpType';
import baseUrl, {baseURL} from '../config/baseUrl'
import {AuthService} from "./auth";

class MyRequest {
    private isRefreshing = false; // 锁：是否正在刷新 Token
    private requestsQueue: PendingRequest[] = [];
    constructor() {
    }



    request<T>(options: RequestConfig): Promise<T> {
        return new Promise((resolve, reject) => {
            if (options.showLoading) wx.showLoading({ title: '请求中' });
            wx.request({
                ...options,
                url: baseUrl + options.url,
                success: (res) => {
                    // 这里强制转换类型，并根据业务逻辑剥离外壳
                    const response = res.data as ResponseData<T>;
                    if (response.code === 200) {
                        resolve(response.data);
                    } else {
                        if (response.code === 401) {
                            this.handle401Error(options, resolve, reject);
                        }
                        reject(response);
                    }
                },
                fail: (err) => reject(err),
                complete: () => {
                    if (options.showLoading) wx.hideLoading();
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
        await AuthService.executeLogin();
    }
}

export const http = new MyRequest();