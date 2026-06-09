import axios from 'axios'

const pendingMap = new Map()

const getPendingKey = (config) => {
  return [config.url, config.method, JSON.stringify(config.data)].join('&')
}

export const addPending = (config) => {
  const key = getPendingKey(config)

  config.cancelToken =
    config.cancelToken ||
    new axios.CancelToken((cancel) => {
      if (!pendingMap.has(key)) {
        pendingMap.set(key, cancel)
      }
    })
}

export const removePending = (config) => {
  const key = getPendingKey(config)

  if (pendingMap.has(key)) {
    const cancel = pendingMap.get(key)
    cancel(key)
    pendingMap.delete(key)
  }
}