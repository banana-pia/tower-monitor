<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">系统配置</h1>
    </div>
    <div class="page-body">
      <div class="config-layout">
        <div class="config-section monitor-card">
          <div class="section-title">报警阈值配置</div>
          <el-form :model="form" label-width="130px" size="small">
            <el-form-item label="加速度预警阈值">
              <el-input-number v-model="form.accelWarn" :step="0.01" :precision="3" /> m/s²
            </el-form-item>
            <el-form-item label="加速度报警阈值">
              <el-input-number v-model="form.accelAlarm" :step="0.01" :precision="3" /> m/s²
            </el-form-item>
            <el-form-item label="倾角预警阈值">
              <el-input-number v-model="form.tiltWarn" :step="0.1" :precision="2" /> °
            </el-form-item>
            <el-form-item label="倾角报警阈值">
              <el-input-number v-model="form.tiltAlarm" :step="0.1" :precision="2" /> °
            </el-form-item>
            <el-form-item>
              <el-button type="primary">保存配置</el-button>
              <el-button>重置</el-button>
            </el-form-item>
          </el-form>
        </div>
        <div class="config-section monitor-card">
          <div class="section-title">采集参数配置</div>
          <el-form :model="form" label-width="130px" size="small">
            <el-form-item label="采样频率">
              <el-select v-model="form.freq" style="width: 150px">
                <el-option label="1 Hz" :value="1" />
                <el-option label="2 Hz" :value="2" />
                <el-option label="5 Hz" :value="5" />
                <el-option label="10 Hz" :value="10" />
              </el-select>
            </el-form-item>
            <el-form-item label="数据上传间隔">
              <el-select v-model="form.uploadInterval" style="width: 150px">
                <el-option label="1 分钟" :value="1" />
                <el-option label="5 分钟" :value="5" />
                <el-option label="10 分钟" :value="10" />
              </el-select>
            </el-form-item>
            <el-form-item label="数据保留天数">
              <el-input-number v-model="form.retentionDays" :min="30" :max="3650" /> 天
            </el-form-item>
            <el-form-item label="启用实时推送">
              <el-switch v-model="form.realtimePush" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary">保存配置</el-button>
              <el-button>重置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
const form = reactive({
  accelWarn: 0.2, accelAlarm: 0.5, tiltWarn: 1.0, tiltAlarm: 3.0,
  freq: 1, uploadInterval: 1, retentionDays: 365, realtimePush: true
})
</script>

<style lang="scss" scoped>
.page-container { height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
.page-header {
  display: flex; align-items: center; padding: 0 24px; height: 56px;
  background: var(--card-bg); border-bottom: 1px solid var(--border-color); flex-shrink: 0;
  .page-title { font-size: 18px; font-weight: 600; color: var(--text-primary); }
}
.page-body { flex: 1; padding: 20px 24px; overflow-y: auto; }
.config-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.config-section {
  padding: 24px;
  .section-title {
    font-size: 14px; font-weight: 600; color: var(--text-primary);
    margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--border-color);
  }
}
</style>
