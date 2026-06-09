import axios from 'axios'

export const createAxios = (config = {}) => {
  const instance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || '',
    timeout: 10000,
    ...config
  })

  return instance
}