<template>
  <div class="data-monitor">
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">数据监控</h1>
      <!-- <div class="header-actions">
        <el-badge :value="3" class="notif-badge">
          <el-button circle :icon="Bell" size="small" class="header-btn" />
        </el-badge>
        <el-button circle :icon="FullScreen" size="small" class="header-btn" />
      </div> -->
    </div>

    <!-- Main Layout -->
    <div class="monitor-layout">
      <!-- Left Panel: Tower List -->
      <div class="tower-panel">
        <div class="panel-header">
          <span class="panel-title">塔筒列表</span>
        </div>
        <div class="search-bar">
          <el-input v-model="searchKeyword" placeholder="搜索塔筒名称或编号" :prefix-icon="Search" size="small" clearable />
          <el-button :icon="Filter" size="small" class="filter-btn" />
        </div>
        <div class="tower-list">
          <div v-for="parent in filteredTowers" :key="parent.parentName" class="parent-item"
            :class="{ 'drop-parent': dropDomList.includes(parent.parentName) }">
            <div :class="{ 'parent-name': true, 'active-parent': selectedTower.parentName === parent.parentName }"
              @click="(el) => selectParent(el, parent)">
              {{ parent.parentName }}
            </div>
            <div v-for="tower in parent['resps']" :key="tower.sn" class="tower-item"
              :class="{ active: currentTowerId === tower.sn }" @click="selectTower(tower, parent)">
              <div class="tower-thumb">
                <svg viewBox="0 0 40 80" fill="none">
                  <polygon points="20,2 28,78 12,78" fill="rgba(100,116,139,0.3)" stroke="rgba(100,116,139,0.6)"
                    stroke-width="1" />
                  <rect x="14" y="30" width="12" height="4" rx="1" fill="rgba(100,116,139,0.5)" />
                  <rect x="15" y="50" width="10" height="4" rx="1" fill="rgba(100,116,139,0.5)" />
                </svg>
              </div>
              <div class="tower-info">
                <div class="tower-name-row">
                  <span class="tower-name">{{ tower.name }}</span>
                  <!-- <span class="status-tag" :class="tower.status">
                  <span class="dot"></span>
                  {{ statusMap[tower.status].label }}
                </span> -->
                </div>
                <div class="tower-meta">编号：{{ tower.sn }}</div>
                <div class="tower-meta" :title="tower.uploadTime">更新时间：{{ tower.uploadTime }}</div>
              </div>
            </div>
          </div>


        </div>
        <!-- Pagination -->
        <!-- <div class="tower-pagination">
          <el-button :icon="ArrowLeft" size="small" circle plain />
          <span class="page-num active">1</span>
          <span class="page-num">2</span>
          <el-button :icon="ArrowRight" size="small" circle plain />
        </div> -->
      </div>

      <!-- Right Panel: Data Content -->
      <div class="data-content">
        <!-- Toolbar -->
        <div class="data-toolbar">
          <!-- <div class="toolbar-left">
            <span class="toolbar-label">当前塔筒：</span>
            <el-select v-model="currentTowerId" size="small" style="width: 130px">
              <el-option v-for="t in towerList" :key="t.sn" :label="t.name" :value="t.sn" />
            </el-select>
            <span class="status-tag normal" style="margin-left: 8px">
              <span class="dot"></span>正常
            </span>
          </div> -->
          <div class="toolbar-center">
            <span class="toolbar-label">时间范围：</span>
            <el-date-picker v-model="dateRange" type="datetimerange" size="small" range-separator="~"
              start-placeholder="开始时间" end-placeholder="结束时间" :clearable="false" style="width: 340px"
              value-format="YYYY-MM-DD HH:mm:ss" />
            <el-button type="primary" size="small" :icon="Search" class="export-btn" @click="onDateRangeChange">
              查询
            </el-button>
          </div>
          <div class="toolbar-right">
            <span class="toolbar-label">传感器类型：</span>
            <el-select v-model="sensorType" size="small" style="width: 100px">
              <el-option label="全部" value="all" />
              <el-option label="加速度计" value="accel" />
              <el-option label="倾角计" value="tilt" />
            </el-select>
            <el-button type="primary" size="small" :icon="Download" class="export-btn" @click="handleExport">
              导出数据
              <el-icon class="el-icon--right">
                <!-- <ArrowDown /> -->
              </el-icon>
            </el-button>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
          <div v-for="(stat, idx) in statsData" :key="idx" class="stat-card monitor-card">
            <div class="stat-icon" :style="{ background: `${stat.color}18`, color: stat.color }">
              <el-icon>
                <component :is="stat.icon" />
              </el-icon>
            </div>
            <div class="stat-body">
              <div class="stat-label">{{ stat.label }}</div>
              <div class="stat-value-row">
                <span class="stat-value" :class="{ 'is-status': stat.isStatus, 'status-green': stat.isStatus }">
                  {{ stat.value }}
                </span>
                <span v-if="stat.unit" class="stat-unit">{{ stat.unit }}</span>
              </div>
              <div class="stat-sub">{{ stat.sub }}</div>
            </div>
          </div>
        </div>

        <!-- Charts Row -->
        <div class="charts-row">
          <!-- Acceleration Chart -->
          <div class="chart-card monitor-card">
            <div class="chart-title">加速度变化趋势 ( 单位：m/s² )</div>
            <div ref="accelChartRef" class="chart-container"></div>
          </div>

          <!-- Tilt Chart -->
          <div class="chart-card monitor-card">
            <div class="chart-title">倾角变化趋势 ( 单位：° )</div>
            <div ref="tiltChartRef" class="chart-container"></div>
          </div>

          <!-- Pie Chart -->
          <div class="chart-card pie-card monitor-card">
            <div class="chart-title">传感器数据占比</div>
            <div ref="pieChartRef" class="chart-container"></div>
          </div>
        </div>

        <!-- Data Table -->
        <div class="table-section monitor-card">
          <div class="table-tabs">
            <span class="tab-item" :class="{ active: activeTab === 'realtime' }"
              @click="activeTab = 'realtime'">加速计数据</span>
            <span class="tab-item" :class="{ active: activeTab === 'stats' }" @click="activeTab = 'stats'">倾角计数据</span>
          </div>
          <div class="table-con" v-if="activeTab === 'realtime'">
            <el-table :data="accelerationList" style="overflow-x: hidden;width: 100%;" height="calc(100% - 45px)"
              :border="false" size="small">
              <el-table-column prop="collectTime" label="时间" width="165" />
              <el-table-column prop="sensorTypeCodeStr" label="传感器类型" width="110" />
              <el-table-column prop="currentAccx" label="当前X轴加速度" align="center" />
              <el-table-column prop="currentAccy" label="当前Y轴加速度" align="center" />
              <el-table-column prop="currentAccz" label="当前Z轴加速度" align="center" />
              <el-table-column prop="accx" label="单次上报 X 轴加速度" align="center" />
              <el-table-column prop="accy" label="单次上报 Y 轴加速度" align="center" />
              <el-table-column prop="accz" label="单次上报 Z 轴加速度" align="center" />
              <el-table-column label="设备状态" align="center" width="90">
                <template #default="{ row }">
                  <span class="status-tag normal">
                    <span class="dot"></span>正常
                  </span>
                </template>
              </el-table-column>
            </el-table>

            <!-- Table Footer -->
            <div class="table-footer">
              <span class="total-info">共 {{ accelerationTotal }} 条</span>
              <el-pagination v-model:current-page="AccelerationCurrentPage" v-model:page-size="AccelerationPageSize"
                layout="prev, pager, next" :total="accelerationTotal" small @change="handlePageChange" />
            </div>
          </div>
          <div class="table-con" v-if="activeTab === 'stats'">
            <el-table :data="tiltList" style="overflow-x: hidden;width: 100%;" height="calc(100% - 45px)"
              :border="false" size="small">
              <el-table-column prop="collectTime" label="时间" width="165" />
              <el-table-column prop="sensorTypeCodeStr" label="传感器类型" width="110" />
              <el-table-column prop="currentX" label="当前 X 轴倾角值" align="center" />
              <el-table-column prop="currentY" label="当前 Y 轴倾角值" align="center" />
              <el-table-column prop="currentZ" label="当前 Z 轴倾角值" align="center" />
              <el-table-column prop="cumulativeX" label="累计 X 轴位移/角度变化" align="center" />
              <el-table-column prop="cumulativeY" label="累计 Y 轴位移/角度变化" align="center" />
              <el-table-column prop="cumulativeZ" label="累计 Z 轴位移/角度变化" align="center" />
              <el-table-column label="设备状态" align="center" width="90">
                <template #default="{ row }">
                  <span class="status-tag normal">
                    <span class="dot"></span>正常
                  </span>
                </template>
              </el-table-column>
            </el-table>

            <!-- Table Footer -->
            <div class="table-footer">
              <span class="total-info">共 {{ tiltTotal }} 条</span>
              <el-pagination v-model:current-page="TiltCurrentPage" v-model:page-size="TiltPageSize"
                layout="prev, pager, next," :total="tiltTotal" small @change="handlePageChange" />
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import * as echarts from 'echarts'
import {
  Bell, FullScreen, Search, Filter, Download, ArrowLeft, ArrowRight, ArrowDown
} from '@element-plus/icons-vue'
import {
  statusMap,
  getAccelerationData,
  getTiltData,
  generateTableData,
  getStatsDataList
} from '@/utils/mockData.js'
import { getBaseList, getAccelerationList, getTiltList, exportAccelerationData, exportTiltData, getAccelerationTrend, getTiltTrend, getSensorDataRatio, getStatsData } from '@/axios/datamonitor.js'
import { ElMessage } from 'element-plus'

// State
const searchKeyword = ref('')
const selectedTower = ref({})
const currentTowerId = ref('')
const dateRange = ref(format())
const sensorType = ref('all')
const activeTab = ref('realtime')
// const currentPage = ref(1)
// const pageSize = ref(10)
const statsData = ref({})
const AccelerationCurrentPage = ref(1)
const AccelerationPageSize = ref(20)
const TiltCurrentPage = ref(1)
const TiltPageSize = ref(20)
const dropDomList = ref([])


// Chart refs
const accelChartRef = ref(null)
const tiltChartRef = ref(null)
const pieChartRef = ref(null)
let accelChart = null
let tiltChart = null
let pieChart = null

// Data
const towerList = ref([])
const accelerationList = ref([])
const accelerationTotal = ref(0)
const tiltList = ref([])
const tiltTotal = ref(0)

// Filtered towers
const filteredTowers = computed(() => {
  if (!searchKeyword.value) {
    selectedTower.value = towerList.value[0] || {}
    return towerList.value
  }
  let filtered = towerList.value.filter(t =>
    t.parentName.includes(searchKeyword.value)
  )

  selectedTower.value = filtered[0] || {}
  return filtered
})

// Table data
const tableData = ref([])
const selectParent = (el, parent) => {
  if (el) {
    if (dropDomList.value.includes(parent.parentName)) {
      dropDomList.value = dropDomList.value.filter(name => name !== parent.parentName)
      el.target.parentNode.offsetHeight
      // 先固定当前真实高度
      el.target.parentNode.style.height = el.target.parentNode.scrollHeight + 'px'

      // 强制重排
      el.target.parentNode.offsetHeight
      el.target.parentNode.style.height = 38 + 'px'
    } else {
      dropDomList.value.push(parent.parentName)
      el.target.parentNode.style.height = el.target.parentNode.scrollHeight + 'px'
    }
  }

  // fetchAccelerationList()
  // fetchTiltList()
}
const selectTower = (tower, parent) => {
  selectedTower.value = parent
  currentTowerId.value = tower.sn || ''
  // fetchAccelerationList()
  // fetchTiltList()
}

const handlePageChange = () => {
  // tableData.value = generateTableData(currentPage.value, pageSize.value).list
  activeTab.value === 'realtime' ? fetchAccelerationList() : fetchTiltList()
}

// Chart colors
const chartColors = {
  blue: '#3b82f6',
  green: '#22c55e',
  orange: '#f59e0b',
  gridLine: '#f1f5f9',
  text: '#94a3b8'
}

const initAccelChart = async () => {
  if (!accelChartRef.value) return
  let echartsData = await getAccelerationTrend({ sn: currentTowerId.value, startTime: dateRange.value[0], endTime: dateRange.value[1] })
  echartsData = echartsData.data || []
  let data = {
    xAxis: [],
    xData: [],
    yData: [],
    zData: []
  }
  echartsData.forEach((item) => {
    data.xAxis.push(item.time)
    data.xData.push(item.currentAccx)
    data.yData.push(item.currentAccy)
    data.zData.push(item.currentAccz)
  })

  accelChart = echarts.init(accelChartRef.value)
  // const data = getAccelerationData()

  accelChart.setOption({
    grid: { top: 30, right: 16, bottom: 30, left: 52 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#fff',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b', fontSize: 12 }
    },
    legend: {
      data: ['X轴', 'Y轴', 'Z轴'],
      right: 0,
      top: 0,
      textStyle: { color: chartColors.text, fontSize: 11 },
      itemWidth: 12,
      itemHeight: 3
    },
    xAxis: {
      type: 'category',
      data: data.xAxis,
      axisLine: { lineStyle: { color: chartColors.gridLine } },
      axisTick: { show: false },
      axisLabel: { color: chartColors.text, fontSize: 11 },
      splitLine: { show: false }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: chartColors.text, fontSize: 11 },
      splitLine: { lineStyle: { color: chartColors.gridLine, type: 'dashed' } },
      axisLine: { show: false },
      axisTick: { show: false }
    },
    series: [
      {
        name: 'X轴',
        type: 'line',
        data: data.xData,
        symbol: 'circle',
        symbolSize: 4,
        lineStyle: { color: chartColors.blue, width: 1.5 },
        itemStyle: { color: chartColors.blue },
        smooth: false
      },
      {
        name: 'Y轴',
        type: 'line',
        data: data.yData,
        symbol: 'circle',
        symbolSize: 4,
        lineStyle: { color: chartColors.green, width: 1.5 },
        itemStyle: { color: chartColors.green },
        smooth: false
      },
      {
        name: 'Z轴',
        type: 'line',
        data: data.zData,
        symbol: 'circle',
        symbolSize: 4,
        lineStyle: { color: chartColors.orange, width: 1.5 },
        itemStyle: { color: chartColors.orange },
        smooth: false
      }
    ]
  })
}

const initTiltChart = async () => {
  if (!tiltChartRef.value) return
  let echartsData = await getTiltTrend({ sn: currentTowerId.value, startTime: dateRange.value[0], endTime: dateRange.value[1] })
  echartsData = echartsData.data || []
  let data = {
    xAxis: [],
    xAngle: [],
    yAngle: [],
    zAngle: []
  }
  echartsData.forEach((item) => {
    data.xAxis.push(item.time)
    data.xAngle.push(item.currentX)
    data.yAngle.push(item.currentY)
    data.zAngle.push(item.currentZ)
  })
  tiltChart = echarts.init(tiltChartRef.value)
  // const data = getTiltData()

  tiltChart.setOption({
    grid: { top: 30, right: 16, bottom: 30, left: 46 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#fff',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b', fontSize: 12 }
    },
    legend: {
      data: ['X轴倾角', 'Y轴倾角', 'Z轴倾角'],
      right: 0,
      top: 0,
      textStyle: { color: chartColors.text, fontSize: 11 },
      itemWidth: 12,
      itemHeight: 3
    },
    xAxis: {
      type: 'category',
      data: data.xAxis,
      axisLine: { lineStyle: { color: chartColors.gridLine } },
      axisTick: { show: false },
      axisLabel: { color: chartColors.text, fontSize: 11 },
      splitLine: { show: false }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: chartColors.text, fontSize: 11 },
      splitLine: { lineStyle: { color: chartColors.gridLine, type: 'dashed' } },
      axisLine: { show: false },
      axisTick: { show: false }
    },
    series: [
      {
        name: 'X轴倾角',
        type: 'line',
        data: data.xAngle,
        symbol: 'circle',
        symbolSize: 4,
        lineStyle: { color: chartColors.blue, width: 1.5 },
        itemStyle: { color: chartColors.blue },
        smooth: false
      },
      {
        name: 'Y轴倾角',
        type: 'line',
        data: data.yAngle,
        symbol: 'circle',
        symbolSize: 4,
        lineStyle: { color: chartColors.green, width: 1.5 },
        itemStyle: { color: chartColors.green },
        smooth: false
      },
      {
        name: 'Z轴倾角',
        type: 'line',
        data: data.zAngle,
        symbol: 'circle',
        symbolSize: 4,
        lineStyle: { color: chartColors.orange, width: 1.5 },
        itemStyle: { color: chartColors.orange },
        smooth: false
      }
    ]
  })
}

const initPieChart = async () => {
  if (!pieChartRef.value) return
  let echartsData = await getSensorDataRatio({ sn: currentTowerId.value, startTime: dateRange.value[0], endTime: dateRange.value[1] })
  echartsData = echartsData.data || []
  let data = [
    { value: echartsData.jsj || 0, name: '加速计', itemStyle: { color: '#3b82f6' } },
    { value: echartsData.qjj || 0, name: '倾角计', itemStyle: { color: '#22c55e' } },
    { value: echartsData.qt || 0, name: '其他', itemStyle: { color: '#1e3a8a' } }
  ]
  pieChart = echarts.init(pieChartRef.value)

  pieChart.setOption({
    tooltip: {
      trigger: 'item',
      backgroundColor: '#fff',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b', fontSize: 12 }
    },
    legend: {
      orient: 'vertical',
      right: 10,
      top: 'center',
      textStyle: { color: chartColors.text, fontSize: 11 },
      icon: 'circle',
      itemWidth: 8,
      itemHeight: 8,
      formatter: (name) => {
        const val = data.find(d => d.name === name)?.value || 0
        const pct = '33.3%'
        return `${name}  ${val.toLocaleString()}`
      },
      rich: {
        name: { color: '#64748b', fontSize: 11 },
        val: { color: '#1e293b', fontSize: 11, fontWeight: 500 }
      }
    },
    series: [
      {
        type: 'pie',
        radius: ['60%', '85%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: 'center',
          formatter: () => `${data.reduce((sum, d) => sum + d.value, 0).toLocaleString()}\n{sub|总数}`,
          rich: {
            total: { fontSize: 20, fontWeight: 700, color: '#1e293b', lineHeight: 28 },
            sub: { fontSize: 11, color: '#94a3b8', lineHeight: 18 }
          }
        },
        emphasis: { label: { show: true } },
        data: data
      }
    ]
  })
}

const handleResize = () => {
  accelChart?.resize()
  tiltChart?.resize()
  pieChart?.resize()
}
//获取塔筒列表
const fetchTowerList = async () => {
  try {
    const response = await getBaseList({ pageNum: 1, pageSize: 2000 })
    console.log('塔筒列表:', response.data)
    // 这里可以将 response.data 赋值给 towerList 或其他状态变量
    if (!response || !response.length) {
      towerList.value = []
      return
    }

    response.forEach((item) => {
      let lastValue = {};
      for (let i = (item.resps.length - 1); i >= 0; i--) {
        if (i == (item.resps.length - 1)) {
          lastValue = item.resps[i];
        } else {
          item.resps[i + 1] = item.resps[i]
        }
      }
      item.resps[0] = lastValue;
    })

    towerList.value = response
    dropDomList.value = [towerList.value[0]?.parentName || '']
    currentTowerId.value = towerList.value[0]?.resps[0].sn || ''
  } catch (error) {
    console.error('获取塔筒列表失败:', error)
  }
}
// 获取统计数据
const fetchStatsData = async () => {
  try {
    const response = await getStatsData({ sn: currentTowerId.value, startTime: dateRange.value[0], endTime: dateRange.value[1] })
    console.log('统计数据:', response)
    // 这里可以将 response 赋值给 statsData 或其他状态变量
    statsData.value = getStatsDataList().map(stat => {
      stat.value = response.data[stat.props] || '--'
      return stat
    })
  } catch (error) {
    console.error('获取统计数据失败:', error)
  }
}
//查询加速计分页列表
const fetchAccelerationList = async () => {
  try {
    const response = await getAccelerationList({ pageNum: AccelerationCurrentPage.value, pageSize: AccelerationPageSize.value, sn: currentTowerId.value, startTime: dateRange.value[0], endTime: dateRange.value[1] })
    console.log('加速计列表:', response.data)
    // 这里可以将 response.data 赋值给 accelerationList 或其他状态变量
    accelerationList.value = response.records || []
    accelerationTotal.value = response.total || 0
  } catch (error) {
    console.error('获取加速计列表失败:', error)
  }
}
//时间范围变化
const onDateRangeChange = () => {
  console.log('选择的时间范围:', dateRange.value)
  // 这里可以根据新的时间范围重新获取数据
  if (currentTowerId.value) {
    fetchAccelerationList()
    fetchTiltList()
  }
}
//查询倾角计分页列表
const fetchTiltList = async () => {
  try {
    const response = await getTiltList({ pageNum: TiltCurrentPage.value, pageSize: TiltPageSize.value, sn: currentTowerId.value, startTime: dateRange.value[0], endTime: dateRange.value[1] })
    console.log('倾角计列表:', response.data)
    // 这里可以将 response.data 赋值给 tiltList 或其他状态变量
    tiltList.value = response.records || []
    tiltTotal.value = response.total || 0
  } catch (error) {
    console.error('获取倾角计列表失败:', error)
  }
}
//日期格式
function format() {
  // 当前时间
  const now = new Date()

  // ✅ 今天 23:59:59
  const end = new Date(now)
  end.setHours(23, 59, 59, 999) // 注意毫秒

  // ✅ 一周前 00:00:00
  const start = new Date(now)
  start.setDate(start.getDate() - 7)
  start.setHours(0, 0, 0, 0)
  const formatData = (data) => {
    const pad = (n) => n.toString().padStart(2, '0')

    const yyyy = data.getFullYear()
    const MM = pad(data.getMonth() + 1)
    const dd = pad(data.getDate())
    const HH = pad(data.getHours())
    const mm = pad(data.getMinutes())
    const ss = pad(data.getSeconds())

    return `${yyyy}-${MM}-${dd} ${HH}:${mm}:${ss}`
  }
  return [formatData(start), formatData(end)]

}
// 导出数据
const handleExport = () => {
  // 这里可以根据 currentTowerId、dateRange 和 sensorType 来导出对应的数据
  console.log('导出数据 - 塔筒ID:', currentTowerId.value, '时间范围:', dateRange.value, '传感器类型:', sensorType.value)
  // 例如，可以调用一个 API 来获取导出的文件链接，或者直接在前端生成 CSV 文件等
  if (sensorType.value === 'accel') {
    HandleExportAccelerationData()
  } else if (sensorType.value === 'tilt') {
    HandleExportTiltData()
  } else {
    // HandleExportAccelerationData()
    // HandleExportTiltData()
    Promise.all([HandleExportAccelerationData(), HandleExportTiltData()])
      .then(results => {
        console.log('所有数据导出完成:', results)
        ElMessage.success('所有数据导出完成')
      })
      .catch(error => {
        console.error('导出数据失败:', error)
        ElMessage.error('导出数据失败，请稍后重试')
      })
  }

}
// 导出加速度数据
const HandleExportAccelerationData = async () => {
  try {
    const response = await exportAccelerationData({ sn: currentTowerId.value, startTime: dateRange.value[0], endTime: dateRange.value[1] })
    console.log('导出加速度数据:', response.data)
    try {
      // ElMessage.success('导出成功');

      const blob = new Blob([response], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `加速计列表_${new Date().getTime()}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
      return {
        type: 'accel',
        success: true
      }
    } catch (error) {
      console.error('导出失败：', error);
      // ElMessage.error('导出数据失败，请稍后重试');
    }
    // 这里可以处理导出的文件，例如下载链接等
  } catch (error) {
    console.error('导出加速度数据失败:', error)
    throw {
      type: 'accel',
      success: false,
      error
    }
  }
}
// 导出倾角数据
const HandleExportTiltData = async () => {
  try {
    const response = await exportTiltData({ sn: currentTowerId.value, startTime: dateRange.value[0], endTime: dateRange.value[1] })
    console.log('导出倾角数据:', response.data)
    // 这里可以处理导出的文件，例如下载链接等
    try {
      // ElMessage.success('导出成功');

      const blob = new Blob([response], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `倾角计列表_${new Date().getTime()}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
      return {
        type: 'tilt',
        success: true
      }
    } catch (error) {
      console.error('导出失败：', error);
      // ElMessage.error('导出数据失败，请稍后重试');
    }
  } catch (error) {
    console.error('导出倾角数据失败:', error)
    throw {
      type: 'tilt',
      success: false,
      error
    }
  }
}
watch(currentTowerId, (newId) => {
  if (newId) {
    fetchAccelerationList()
    fetchTiltList()
    fetchStatsData()
    initAccelChart()
    initTiltChart()
    initPieChart()
  }
})
watch(dateRange, (val) => {
  if (!val || val.length !== 2) return

  let [start, end] = val

  if (!end) return

  // 判断是否是 00:00:00
  if (end.endsWith('00:00:00')) {
    end = end.replace('00:00:00', '23:59:59')

    // ⚠️ 重新赋值（必须是字符串）
    dateRange.value = [start, end]
  }
})

onMounted(async () => {
  await nextTick()
  await fetchTowerList()
  setTimeout(() => {
    // initAccelChart()
    // initTiltChart()
    // initPieChart()
  }, 100)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  accelChart?.dispose()
  tiltChart?.dispose()
  pieChart?.dispose()
})
</script>

<style lang="scss" scoped>
.data-monitor {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 56px;
  background: var(--card-bg);
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;

  .page-title {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .header-btn {
    border-color: var(--border-color);
    color: var(--text-secondary);
  }
}

.monitor-layout {
  display: flex;
  flex: 1;
  overflow: hidden;
  gap: 0;
}

// Tower Panel
.tower-panel {
  width: 220px;
  flex-shrink: 0;
  background: var(--card-bg);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.panel-header {
  padding: 14px 16px 8px;

  .panel-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
}

.search-bar {
  padding: 0 10px 10px;
  display: flex;
  gap: 6px;
  align-items: center;

  .filter-btn {
    flex-shrink: 0;
    border-color: var(--border-color);
    color: var(--text-secondary);
  }
}

.tower-list {
  flex: 1;
  overflow-y: auto;
  padding: 0 8px;
}

.parent-name {
  padding: 6px;
  text-align: center;
  background: #f1f5f9;
  font-size: 16px;
  color: #000000;
  cursor: pointer;
  font-weight: 600;
}

.parent-item {
  transition: height .6s ease;
  overflow: hidden;
}

// .parent-item.drop-parent {
//   max-height: 38px;
//   overflow: hidden;
//   transition: max-height 1s ease;
// }

.active-parent {
  background: #1565d8;
  color: #fff;
}

.tower-item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 10px 10px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s ease;
  margin-bottom: 2px;

  &:hover {
    background: #f8fafc;
  }

  &.active {
    background: #eff6ff;
    border: 1px solid #bfdbfe;
  }

  .tower-thumb {
    width: 28px;
    height: 44px;
    flex-shrink: 0;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  .tower-info {
    flex: 1;
    min-width: 0;
  }

  .tower-name-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2px;
    gap: 4px;
  }

  .tower-name {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
  }

  .tower-meta {
    font-size: 11px;
    color: var(--text-muted);
    line-height: 1.6;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .status-tag {
    font-size: 11px;
    flex-shrink: 0;
  }
}

.tower-pagination {
  padding: 10px 16px;
  border-top: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  gap: 6px;
  justify-content: center;

  .page-num {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    font-size: 12px;
    cursor: pointer;
    color: var(--text-secondary);

    &.active {
      background: var(--primary-color);
      color: #fff;
      font-weight: 600;
    }
  }
}

// Data Content
.data-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

// Toolbar
.data-toolbar {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  .toolbar-label {
    font-size: 13px;
    color: var(--text-secondary);
    white-space: nowrap;
  }

  .toolbar-left,
  .toolbar-center,
  .toolbar-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .toolbar-right {
    margin-left: auto;
  }

  .export-btn {
    background: var(--primary-color);
    border-color: var(--primary-color);
  }
}

// Stats Grid
.stats-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}

.stat-card {
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 12px;

  .stat-icon {
    width: 40px;
    height: 40px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }

  .stat-body {
    flex: 1;
    min-width: 0;
  }

  .stat-label {
    font-size: 11px;
    color: var(--text-muted);
    margin-bottom: 2px;
  }

  .stat-value-row {
    display: flex;
    align-items: baseline;
    gap: 3px;
  }

  .stat-value {
    font-size: 20px;
    font-weight: 700;
    color: var(--text-primary);
    line-height: 1.2;

    &.status-green {
      color: var(--success-color);
      font-size: 16px;
    }
  }

  .stat-unit {
    font-size: 11px;
    color: var(--text-muted);
  }

  .stat-sub {
    font-size: 11px;
    color: var(--text-muted);
    margin-top: 1px;
  }
}

// Charts Row
.charts-row {
  display: grid;
  grid-template-columns: 1fr 1fr 320px;
  gap: 12px;
}

.chart-card {
  padding: 14px;

  .chart-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 10px;
  }

  .chart-container {
    height: 200px;
  }

  &.pie-card {
    .chart-container {
      height: 200px;
    }
  }
}

// Table Section
.table-section {
  overflow: hidden;

  .table-tabs {
    display: flex;
    gap: 0;
    padding: 0 16px;
    border-bottom: 1px solid var(--border-color);

    .tab-item {
      padding: 12px 16px;
      font-size: 13px;
      cursor: pointer;
      color: var(--text-secondary);
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      transition: all 0.15s;

      &.active {
        color: var(--primary-color);
        border-bottom-color: var(--primary-color);
        font-weight: 600;
      }

      &:hover:not(.active) {
        color: var(--text-primary);
      }
    }
  }

  .table-con {
    margin-top: 10px;
    height: calc(100% - 56px);
    padding: 0 16px;
  }
}

.table-footer {
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--border-color);

  .total-info {
    font-size: 12px;
    color: var(--text-muted);
  }
}
</style>
