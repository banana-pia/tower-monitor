<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">报表中心</h1>
      <el-button type="primary" :icon="Download" size="small">生成报告</el-button>
    </div>
    <div class="page-body">
      <div class="report-list monitor-card">
        <div class="report-header-row">
          <span>报表名称</span><span>塔筒</span><span>生成时间</span><span>类型</span><span>操作</span>
        </div>
        <div v-for="report in reports" :key="report.id" class="report-row">
          <span class="report-name"><el-icon><Document /></el-icon> {{ report.name }}</span>
          <span class="report-tower">{{ report.tower }}</span>
          <span class="report-time">{{ report.time }}</span>
          <span>
            <el-tag :type="report.type === '日报' ? '' : report.type === '周报' ? 'success' : 'warning'" size="small">{{ report.type }}</el-tag>
          </span>
          <span class="report-actions">
            <el-button size="small" link type="primary">查看</el-button>
            <el-button size="small" link type="primary">下载</el-button>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Download, Document } from '@element-plus/icons-vue'
const reports = [
  { id: 1, name: '塔筒A-01日报 2024-05-28', tower: '塔筒A-01', time: '2024-05-28 23:59:00', type: '日报' },
  { id: 2, name: '塔筒B-02预警报告 2024-05-28', tower: '塔筒B-02', time: '2024-05-28 20:00:00', type: '预警报告' },
  { id: 3, name: '所有塔筒周报 2024-05-26', tower: '全部', time: '2024-05-26 08:00:00', type: '周报' },
  { id: 4, name: '塔筒C-01异常报告 2024-05-25', tower: '塔筒C-01', time: '2024-05-25 15:30:00', type: '预警报告' },
  { id: 5, name: '塔筒A-01日报 2024-05-27', tower: '塔筒A-01', time: '2024-05-27 23:59:00', type: '日报' },
]
</script>

<style lang="scss" scoped>
.page-container { height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
.page-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px; height: 56px;
  background: var(--card-bg); border-bottom: 1px solid var(--border-color); flex-shrink: 0;
  .page-title { font-size: 18px; font-weight: 600; color: var(--text-primary); }
}
.page-body { flex: 1; padding: 20px 24px; overflow-y: auto; }
.report-list { overflow: hidden; }
.report-header-row, .report-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1.5fr 100px 120px;
  align-items: center;
  padding: 12px 20px;
  gap: 12px;
  font-size: 13px;
}
.report-header-row {
  background: #f8fafc;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
}
.report-row {
  border-top: 1px solid var(--border-color);
  &:hover { background: #f8fafc; }
  .report-name {
    display: flex; align-items: center; gap: 6px;
    color: var(--text-primary); font-weight: 500;
    .el-icon { color: var(--primary-color); }
  }
  .report-tower, .report-time { color: var(--text-secondary); font-size: 12px; }
  .report-actions { display: flex; gap: 4px; }
}
</style>
