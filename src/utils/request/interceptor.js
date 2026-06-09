import { addPending, removePending } from './cancel'
import { subscribeTokenRefresh, handleRefreshToken } from './retry'

// ⚠️ 你要自己实现这个 API
// 示例：调用你的刷新token接口
const refreshTokenAPI = async () => {
  // 这里换成你真实接口
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('new_token_' + Date.now())
    }, 1000)
  })
}

export const setupInterceptors = (instance) => {
  // 请求拦截
  instance.interceptors.request.use((config) => {
    removePending(config)
    addPending(config)

    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  })

  // 响应拦截
  instance.interceptors.response.use(
    (response) => {
      removePending(response.config)

      const res = response.data

      // if (res.code !== 0) {
      //   return Promise.reject(res)
      // }

      return res
    },
    async (error) => {
      const { response, config } = error

      // Token 过期
      if (response && response.status === 401 && !config._retry) {
        config._retry = true

        return new Promise((resolve) => {
          subscribeTokenRefresh((token) => {
            config.headers.Authorization = `Bearer ${token}`
            resolve(instance(config))
          })

          handleRefreshToken(async () => {
            const newToken = await refreshTokenAPI()
            localStorage.setItem('token', newToken)
            return newToken
          })
        })
      }

      return Promise.reject(error)
    }
  )
}