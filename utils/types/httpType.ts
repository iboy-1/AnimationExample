// 请求拦截器：接受配置，返回处理后的配置
export type RequestInterceptor = (config: RequestConfig) => RequestConfig | Promise<RequestConfig>;

// 响应拦截器：接受原生响应，返回处理后的业务数据或错误
export type ResponseInterceptor = <T>(response: WechatMiniprogram.RequestSuccessCallbackResult) => T | Promise<T>;

export interface PendingRequest {
  config: RequestConfig;
  resolve: (value: any) => void;
  reject: (reason: any) => void;
}

export interface ResponseData<T = any> {
  code: number;
  data: T;
  message: string;
}

export interface RequestConfig extends WechatMiniprogram.RequestOption {
  showLoading?: boolean;
}