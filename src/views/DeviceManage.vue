<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">设备管理</h1>
    </div>
    <div class="page-body">
      <div class="device-grid">
        <div v-for="device in devices" :key="device.id" class="device-card monitor-card">
          <div class="device-header">
            <div class="device-icon">
              <el-icon><Setting /></el-icon>
            </div>
            <div class="device-info">
              <div class="device-name">{{ device.name }}</div>
              <div class="device-id">SN: {{ device.sn }}</div>
            </div>
            <span class="status-tag" :class="device.status">
              <span class="dot"></span>{{ statusLabels[device.status] }}
            </span>
          </div>
          <div class="device-body">
            <div class="device-meta-row">
              <span class="meta-label">安装位置</span>
              <span class="meta-value">{{ device.location }}</span>
            </div>
            <div class="device-meta-row">
              <span class="meta-label">采样频率</span>
              <span class="meta-value">{{ device.freq }} Hz</span>
            </div>
            <div class="device-meta-row">
              <span class="meta-label">最后心跳</span>
              <span class="meta-value">{{ device.lastHeartbeat }}</span>
            </div>
            <div class="device-meta-row">
              <span class="meta-label">固件版本</span>
              <span class="meta-value">v{{ device.firmware }}</span>
            </div>
          </div>
          <div class="device-actions">
            <el-button size="small" plain>配置</el-button>
            <el-button size="small" plain>诊断</el-button>
            <el-button size="small" type="primary" plain>详情</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Setting } from '@element-plus/icons-vue'

const statusLabels = { normal: '在线', warning: '预警', error: '离线' }

const devices = [
  { id: 1, name: '加速度传感器 A-01-1', sn: 'ACC20240101', location: '塔筒A-01 底部', freq: 1, lastHeartbeat: '2024-05-28 23:59:59', firmware: '2.1.3', status: 'normal' },
  { id: 2, name: '倾角传感器 A-01-2', sn: 'TLT20240102', location: '塔筒A-01 中部', freq: 1, lastHeartbeat: '2024-05-28 23:59:58', firmware: '2.1.3', status: 'normal' },
  { id: 3, name: '加速度传感器 B-02-1', sn: 'ACC20240103', location: '塔筒B-02 底部', freq: 1, lastHeartbeat: '2024-05-28 23:58:00', firmware: '2.0.9', status: 'warning' },
  { id: 4, name: '倾角传感器 C-01-1', sn: 'TLT20240104', location: '塔筒C-01 中部', freq: 1, lastHeartbeat: '2024-05-28 22:00:00', firmware: '2.1.3', status: 'error' },
  { id: 5, name: '加速度传感器 C-02-1', sn: 'ACC20240105', location: '塔筒C-02 底部', freq: 1, lastHeartbeat: '2024-05-28 23:59:55', firmware: '2.1.3', status: 'normal' },
  { id: 6, name: '倾角传感器 D-01-1', sn: 'TLT20240106', location: '塔筒D-01 顶部', freq: 1, lastHeartbeat: '2024-05-28 23:59:50', firmware: '2.1.3', status: 'normal' },
]
</script>

<style lang="scss" scoped>
.page-container { height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
.page-header {
  display: flex; align-items: center; padding: 0 24px; height: 56px;
  background: var(--card-bg); border-bottom: 1px solid var(--border-color); flex-shrink: 0;
  .page-title { font-size: 18px; font-weight: 600; color: var(--text-primary); }
}
.page-body { flex: 1; padding: 20px 24px; overflow-y: auto; }
.device-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}
.device-card {
  padding: 16px;
  .device-header {
    display: flex; align-items: center; gap: 12px; margin-bottom: 16px;
    .device-icon {
      width: 38px; height: 38px; background: #eff6ff; border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-size: 18px; color: var(--primary-color);
    }
    .device-info { flex: 1; }
    .device-name { font-size: 13px; font-weight: 600; color: var(--text-primary); }
    .device-id { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
  }
  .device-body { margin-bottom: 14px; }
  .device-meta-row {
    display: flex; justify-content: space-between; padding: 5px 0;
    border-bottom: 1px dashed var(--border-color);
    &:last-child { border-bottom: none; }
    .meta-label { font-size: 12px; color: var(--text-muted); }
    .meta-value { font-size: 12px; color: var(--text-primary); font-weight: 500; }
  }
  .device-actions { display: flex; gap: 8px; justify-content: flex-end; }
}
</style>
