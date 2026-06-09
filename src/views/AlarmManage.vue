<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">报警管理</h1>
    </div>
    <div class="page-body">
      <div class="empty-state monitor-card">
        <el-icon class="empty-icon"><Bell /></el-icon>
        <h3>报警管理</h3>
        <p>查看和管理所有塔筒报警记录，配置报警阈值和通知规则</p>
        <div class="alarm-stats">
          <div class="alarm-stat">
            <span class="count danger">3</span>
            <span class="label">活跃报警</span>
          </div>
          <div class="alarm-stat">
            <span class="count warning">12</span>
            <span class="label">今日预警</span>
          </div>
          <div class="alarm-stat">
            <span class="count success">156</span>
            <span class="label">本月已处理</span>
          </div>
        </div>
        <el-button type="primary">查看报警记录</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Bell } from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
.page-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.page-header {
  display: flex;
  align-items: center;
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
}
.page-body {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}
.empty-state {
  max-width: 500px;
  margin: 60px auto 0;
  padding: 48px 40px;
  text-align: center;
  .empty-icon {
    font-size: 48px;
    color: #94a3b8;
    margin-bottom: 16px;
  }
  h3 {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 8px;
  }
  p {
    font-size: 13px;
    color: var(--text-muted);
    line-height: 1.6;
    margin-bottom: 24px;
  }
}
.alarm-stats {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-bottom: 32px;
  .alarm-stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    .count {
      font-size: 28px;
      font-weight: 700;
      &.danger { color: var(--danger-color); }
      &.warning { color: var(--warning-color); }
      &.success { color: var(--success-color); }
    }
    .label {
      font-size: 12px;
      color: var(--text-muted);
    }
  }
}
</style>
