import { createRouter, createWebHashHistory } from 'vue-router'
import Layout from '@/components/Layout.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/data-monitor',
    children: [
      {
        path: 'data-monitor',
        name: 'DataMonitor',
        component: () => import('@/views/DataMonitor.vue'),
        meta: { title: '数据监控', icon: 'Monitor' }
      },
      {
        path: 'wind-turbine-3d',
        name: 'WindTurbine3D',
        component: () => import('@/views/WindTurbine3D.vue'),
        meta: { title: '三维风机', icon: 'Cpu' }
      },
      {
        path: 'alarm-manage',
        name: 'AlarmManage',
        component: () => import('@/views/AlarmManage.vue'),
        meta: { title: '报警管理', icon: 'Bell' }
      },
      {
        path: 'device-manage',
        name: 'DeviceManage',
        component: () => import('@/views/DeviceManage.vue'),
        meta: { title: '设备管理', icon: 'Setting' }
      },
      {
        path: 'report-center',
        name: 'ReportCenter',
        component: () => import('@/views/ReportCenter.vue'),
        meta: { title: '报表中心', icon: 'DataAnalysis' }
      },
      {
        path: 'system-config',
        name: 'SystemConfig',
        component: () => import('@/views/SystemConfig.vue'),
        meta: { title: '系统配置', icon: 'Tools' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
