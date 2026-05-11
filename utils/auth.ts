import config from "../config/baseUrl";
import { ResponseData } from "../utils/types/httpType";

interface LoginData {
  token: string,
  expiresAt: string,
  user: any
}

class AuthService {
    private static isLoggingIn = false;
    private static loginQueue: Array<{
        resolve: (token: string) => void;
        reject: (error: Error) => void;
    }> = [];

    static async getToken(): Promise<string> {
        const token = wx.getStorageSync('token');
        const expires = wx.getStorageSync('expires');
        console.log(token);
        if (token && expires && expires > Date.now()) {
            return token;
        }
        if (this.isLoggingIn) {
            return new Promise((resolve, reject) => {
                this.loginQueue.push({ resolve, reject });
            });
        }

        return this.executeLogin();
    }

    public static async executeLogin(): Promise<string> {
        this.isLoggingIn = true;
        try {
            const { code } = await this.wxLogin();
            const res = await this.requestLogin(code);
            wx.setStorageSync('token', res.token);
            wx.setStorageSync('expires', res.expiresAt);
            this.loginQueue.forEach(({ resolve }) => resolve(res.token));
            this.loginQueue = [];
            return res.token;
        } catch (err) {
            const loginError = new Error("登录失败");
            this.loginQueue.forEach(({ reject }) => reject(loginError));
            this.loginQueue = [];
            throw loginError;
        } finally {
            this.isLoggingIn = false;
        }
    }

    private static wxLogin(): Promise<WechatMiniprogram.LoginSuccessCallbackResult> {
        return new Promise((resolve, reject) => {
            wx.login({
                success: (res) => resolve(res),
                fail: (err) => reject(err)
            });
        });
    }

    private static requestLogin(code: string): Promise<LoginData> {
        return new Promise((resolve, reject) => {
            wx.request({
                url: `${config.baseURL}/auth/login`,
                method: "POST",
                data: { code },
                success: (res) => {
                    const response = res.data as ResponseData;
                    console.log(res);
                    if (response.code === 200 && response.data?.token) {
                        resolve(response.data);
                    } else {
                        reject(new Error(response.message || "登录失败"));
                    }
                },
                fail: () => reject(new Error("登录失败"))
            });
        });
    }
}

export {
    AuthService
};