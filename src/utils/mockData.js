// Mock data for tower monitoring system

export const towerList = [
  { id: 'A-01', name: '塔筒 A-01', status: 'normal', points: 24, updateTime: '2024-05-28 23:59:59', image: null },
  { id: 'A-02', name: '塔筒 A-02', status: 'normal', points: 24, updateTime: '2024-05-28 23:59:59', image: null },
  { id: 'B-01', name: '塔筒 B-01', status: 'normal', points: 24, updateTime: '2024-05-28 23:59:59', image: null },
  { id: 'B-02', name: '塔筒 B-02', status: 'warning', points: 24, updateTime: '2024-05-28 23:59:59', image: null },
  { id: 'C-01', name: '塔筒 C-01', status: 'error', points: 24, updateTime: '2024-05-28 23:59:59', image: null },
  { id: 'C-02', name: '塔筒 C-02', status: 'normal', points: 24, updateTime: '2024-05-28 23:59:59', image: null },
  { id: 'D-01', name: '塔筒 D-01', status: 'normal', points: 24, updateTime: '2024-05-28 23:59:59', image: null }
]

export const statusMap = {
  normal: { label: '正常', type: 'normal' },
  warning: { label: '预警', type: 'warning' },
  error: { label: '异常', type: 'error' }
}

// Generate time labels for 24 hours
export const generateTimeLabels = () => {
  const labels = []
  for (let h = 0; h <= 23; h += 4) {
    labels.push(`${String(h).padStart(2, '0')}:00`)
  }
  labels.push('23:59')
  return labels
}

// Generate random waveform data
export const generateWaveData = (count, base, amplitude, offset = 0) => {
  return Array.from({ length: count }, (_, i) => {
    return +(base + offset + Math.sin(i * 0.4) * amplitude + (Math.random() - 0.5) * amplitude * 0.5).toFixed(3)
  })
}

// Generate acceleration chart data
export const getAccelerationData = () => {
  const count = 30
  return {
    xAxis: Array.from({ length: count }, (_, i) => {
      const hour = Math.floor((i / count) * 24)
      return `${String(hour).padStart(2, '0')}:00`
    }),
    xData: generateWaveData(count, 0.05, 0.12),
    yData: generateWaveData(count, 0, 0.08),
    zData: generateWaveData(count, -0.15, 0.08)
  }
}

// Generate tilt angle chart data
export const getTiltData = () => {
  const count = 30
  return {
    xAxis: Array.from({ length: count }, (_, i) => {
      const hour = Math.floor((i / count) * 24)
      return `${String(hour).padStart(2, '0')}:00`
    }),
    xAngle: generateWaveData(count, 0.3, 0.6),
    yAngle: generateWaveData(count, -0.5, 0.4)
  }
}

// Generate real-time table data
export const generateTableData = (page = 1, size = 10) => {
  const data = []
  const baseTime = new Date('2024-05-28 23:59:59')
  
  for (let i = 0; i < size * 5; i++) {
    const t = new Date(baseTime.getTime() - i * 1000)
    const isAccel = i % 3 !== 2
    const timeStr = t.toISOString().replace('T', ' ').substring(0, 19)
    
    data.push({
      time: timeStr,
      sensorType: isAccel ? '加速度计' : '倾角计',
      x: isAccel ? +(Math.random() * 0.02 - 0.005).toFixed(3) : '-',
      y: isAccel ? +(Math.random() * 0.02 - 0.015).toFixed(3) : '-',
      z: isAccel ? +(Math.random() * 0.005).toFixed(3) : '-',
      xAngle: !isAccel ? +(Math.random() * 0.2 + 0.35).toFixed(2) : '-',
      yAngle: !isAccel ? +(-Math.random() * 0.1 - 0.25).toFixed(2) : '-',
      status: 'normal'
    })
  }
  
  const start = (page - 1) * size
  return { list: data.slice(start, start + size), total: 86400 }
}

// Stats data
export const getStatsDataList = () => [
  { label: '最大加速度', value: '--', props: 'currentAccx', unit: 'm/s²', sub: 'X 轴方向', icon: 'TrendCharts', color: '#3b82f6' },
  { label: '最大倾角', value: '--', props: 'currentY', unit: '°', sub: 'Y 轴方向', icon: 'Compass', color: '#f59e0b' },
  { label: '监测时长', value: '--', props: 'hours', unit: 'h', sub: '数据时长', icon: 'Clock', color: '#06b6d4' },
  { label: '数据点数', value: '--', props: 'count', unit: '', sub: '总数据点', icon: 'Calendar', color: '#8b5cf6' },
  { label: '采样频率', value: '--', props: 'frequency', unit: '小时/条', sub: '采样频率', icon: 'Timer', color: '#3b82f6' },
  { label: '设备状态', value: '--', props: 'status', unit: '', sub: '运行正常', icon: 'SuccessFilled', color: '#22c55e', isStatus: true }
]
