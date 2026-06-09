let isRefreshing = false
let queue = []

export const subscribeTokenRefresh = (cb) => {
  queue.push(cb)
}

export const onRefreshed = (token) => {
  queue.forEach((cb) => cb(token))
  queue = []
}

export const handleRefreshToken = async (refreshFn) => {
  if (!isRefreshing) {
    isRefreshing = true
    try {
      const newToken = await refreshFn()
      onRefreshed(newToken)
      return newToken
    } finally {
      isRefreshing = false
    }
  }
}