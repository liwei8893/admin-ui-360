export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'OFF'

export interface ProgressCompose {
    size: number
    loaded: number
    percent: number
    fromCache?: boolean
}

export interface UploadInfo {
    id: string
    url: string
}

export interface InternalConfig {
    /** 是否开启 cdn 加速 */
    useCdnDomain: boolean
    /** 是否开启服务端校验 */
    checkByServer: boolean
    /** 是否对分片进行 md5校验 */
    checkByMD5: boolean
    /** 强制直传 */
    forceDirect: boolean
    /** 上传失败后重试次数 */
    retryCount: number
    /** 自定义上传域名 */
    uphost: string[]
    /** 自定义分片上传并发请求量 */
    concurrentRequestLimit: number
    /** 分片大小，单位为 MB */
    chunkSize: number
    /** 上传域名协议 */
    upprotocol: 'https' | 'http'
    /** 上传区域 */
    region?: typeof region[keyof typeof region]
    /** 是否禁止统计日志上报 */
    disableStatisticsReport: boolean
    /** 设置调试日志输出模式，默认 `OFF`，不输出任何日志 */
    debugLogLevel?: LogLevel
}

export interface Config extends Partial<Omit<InternalConfig, 'upprotocol' | 'uphost'>> {
    /** 上传域名协议 */
    upprotocol?: InternalConfig['upprotocol'] | 'https:' | 'http:'
    /** 自定义上传域名 */
    uphost?: InternalConfig['uphost'] | string
}

export interface Extra {
    /** 文件原文件名 */
    fname: string
    /** 用来放置自定义变量 */
    customVars?: { [key: string]: string }
    /** 自定义元信息 */
    metadata?: { [key: string]: string }
    /** 文件类型设置 */
    mimeType?: string //
}

/** 传递给外部的上传进度信息 */
export interface UploadProgress {
    total: ProgressCompose
    uploadInfo?: UploadInfo
    chunks?: ProgressCompose[]
}

export declare enum QiniuErrorName {
    InvalidFile = "InvalidFile",
    InvalidToken = "InvalidToken",
    InvalidMetadata = "InvalidMetadata",
    InvalidChunkSize = "InvalidChunkSize",
    InvalidCustomVars = "InvalidCustomVars",
    NotAvailableUploadHost = "NotAvailableUploadHost",
    ReadCacheFailed = "ReadCacheFailed",
    InvalidCacheData = "InvalidCacheData",
    WriteCacheFailed = "WriteCacheFailed",
    RemoveCacheFailed = "RemoveCacheFailed",
    GetCanvasContextFailed = "GetCanvasContextFailed",
    UnsupportedFileType = "UnsupportedFileType",
    FileReaderReadFailed = "FileReaderReadFailed",
    NotAvailableXMLHttpRequest = "NotAvailableXMLHttpRequest",
    InvalidProgressEventTarget = "InvalidProgressEventTarget",
    RequestError = "RequestError"
}

export declare class QiniuError implements Error {
    name: QiniuErrorName;
    message: string;
    stack: string | undefined;
    constructor(name: QiniuErrorName, message: string);
}

export declare class QiniuRequestError extends QiniuError {
    code: number;
    reqId: string;
    /**
     * @description 标记当前的 error 类型是一个 QiniuRequestError
     * @deprecated 下一个大版本将会移除，不推荐使用，推荐直接使用 instanceof 进行判断
     */
    isRequestError: boolean;
    /**
     * @description 发生错误时服务端返回的错误信息，如果返回不是一个合法的 json、则该字段为 undefined
     */
    data?: any;
    constructor(code: number, reqId: string, message: string, data?: any);
}

/**
 * @description 由于跨域、证书错误、断网、host 解析失败、系统拦截等原因导致的错误
 */
export declare class QiniuNetworkError extends QiniuRequestError {
    constructor(message: string, reqId?: string);
}

export type UploadCompleteData = any
