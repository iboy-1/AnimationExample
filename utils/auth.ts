import {login} from "../api/login";

class AuthService {
    private static isLoggingIn = false;
    private static loginQueue: Array<(token: string) => void> = [];

    static async getToken(): Promise<string> {
        const token = wx.getStorageSync('token');
        const expires = wx.getStorageSync('expires');
        if (token && expires && expires > Date.now()) {
            return token;
        }
        if (this.isLoggingIn) {
            return new Promise((resolve) => {
                this.loginQueue.push(resolve);
            });
        }

        return this.executeLogin();
    }

    public static async executeLogin(): Promise<string> {
        this.isLoggingIn = true;
        try {
            const {code} = await this.wxLogin();
            const res = await login({code});
            console.log('login ->', res)
            wx.setStorageSync('token', res.token);
            wx.setStorageSync('expires', Date.now() + 1000 * 60 * 60 * 2);
            this.loginQueue.forEach((resolve) => resolve(res.token));
            return res.token;
        } catch (err) {
            console.log("登录失败")
            throw new Error("登录失败");
        }
    }

    private static wxLogin(): Promise<string> {
        return new Promise((resolve, reject) => {
            wx.login({
                success: (res) => resolve(res),
                fail: (err) => reject(err)
            });
        });
    }
}

export {
    AuthService
};