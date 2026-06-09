import { request, downloadRequest } from '@/utils/request'

// 分页查询MQTT设备配置列表
export const getBaseList = (data) => {
  return request.post('/interface/monitor/getBaseList', data)
}
// 查询加速计分页列表
export const getAccelerationList = (data) => {
  return request.post('/interface/monitor/getAccelerList ', data)
}
// 查询倾角计分页列表
export const getTiltList = (data) => {
  return request.post('/interface/monitor/getInclinList', data)
}
// 导出加速计监测数据到Excel
export const exportAccelerationData = (data) => {
  return downloadRequest.get('/interface/monitor/exportAccelerWithCondition', { params: data })
}
// 导出倾角计监测数据到Excel
export const exportTiltData = (data) => {
  return downloadRequest.get('/interface/monitor/exportInclinWithCondition', { params: data })
}
// 数据监测统计分析
export const getStatsData = (data) => {
  return request.post('/interface/monitor/getMonitor', data)
}
// 加速度变化趋势
export const getAccelerationTrend = (data) => {
  return request.post('/interface/monitor/getAccelerMonitor', data)
}
// 倾角变化趋势
export const getTiltTrend = (data) => {
  return request.post('/interface/monitor/getInclinMonitor', data)
}
// 传感器数据占比
export const getSensorDataRatio = (data) => {
  return request.post('/interface/monitor/getSensorDataProp', data)
}    