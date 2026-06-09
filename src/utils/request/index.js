import { createAxios } from './http'
import { setupInterceptors } from './interceptor'

// 普通请求实例
const request = createAxios()
setupInterceptors(request)

// 上传专用实例
const uploadRequest = createAxios({
  headers: {
    'Content-Type': 'multipart/form-data'
  }
})
// 下载专用实例
const downloadRequest = createAxios({
  responseType: 'blob' // ✅ 关键配置，确保响应数据以 Blob 形式返回
})
setupInterceptors(uploadRequest)
setupInterceptors(downloadRequest)

export { request, uploadRequest, downloadRequest }