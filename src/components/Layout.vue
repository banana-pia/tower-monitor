<template>
  <div class="layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <!-- Logo -->
      <div class="sidebar-logo">
        <div class="logo-icon">
          <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="36" height="36" rx="8" fill="#1565d8"/>
            <path d="M18 6L22 14H26L20 22H24L14 30L16 22H12L16 14H12L18 6Z" fill="white"/>
          </svg>
        </div>
        <div class="logo-text">
          <span class="logo-title">中车塔筒</span>
          <span class="logo-sub">监测系统</span>
        </div>
      </div>

      <!-- Navigation Menu -->
      <nav class="sidebar-nav">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
        >
          <el-icon class="nav-icon"><component :is="item.icon" /></el-icon>
          <span class="nav-label">{{ item.title }}</span>
          <span v-if="item.badge" class="nav-badge">{{ item.badge }}</span>
        </router-link>
      </nav>

      <!-- User info -->
      <div class="sidebar-footer">
        <div class="user-info">
          <div class="user-avatar">
            <el-icon><UserFilled /></el-icon>
          </div>
          <span class="user-name">admin</span>
          <el-icon class="user-arrow"><ArrowDown /></el-icon>
        </div>
        <el-icon class="menu-icon"><Operation /></el-icon>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const menuItems = [
  { path: '/data-monitor', title: '数据监控', icon: 'Monitor' },
  { path: '/wind-turbine-3d', title: '三维风机', icon: 'Cpu' },
  // { path: '/alarm-manage', title: '报警管理', icon: 'Bell', badge: 3 },
  // { path: '/device-manage', title: '设备管理', icon: 'Setting' },
  // { path: '/report-center', title: '报表中心', icon: 'DataAnalysis' },
  // { path: '/system-config', title: '系统配置', icon: 'Tools' }
]

const isActive = (path) => route.path === path || route.path.startsWith(path)
</script>

<style lang="scss" scoped>
.layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  width: var(--sidebar-width);
  background: var(--sidebar-bg);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  position: relative;
  z-index: 100;

  &::after {
    content: '';
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 1px;
    background: rgba(255,255,255,0.08);
  }
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 16px;
  border-bottom: 1px solid rgba(255,255,255,0.08);

  .logo-icon {
    width: 36px;
    height: 36px;
    flex-shrink: 0;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  .logo-text {
    display: flex;
    flex-direction: column;
    line-height: 1.3;

    .logo-title {
      color: #fff;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.5px;
    }

    .logo-sub {
      color: var(--sidebar-text-muted);
      font-size: 11px;
    }
  }
}

.sidebar-nav {
  flex: 1;
  padding: 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  color: var(--sidebar-text);
  text-decoration: none;
  font-size: 14px;
  transition: all 0.2s ease;
  position: relative;
  cursor: pointer;

  &:hover {
    background: rgba(255,255,255,0.08);
    color: #fff;
  }

  &.active {
    background: var(--sidebar-active-bg);
    color: #fff;
    font-weight: 500;
    box-shadow: 0 2px 8px rgba(21, 101, 216, 0.4);

    .nav-icon {
      color: #fff;
    }
  }

  .nav-icon {
    font-size: 16px;
    flex-shrink: 0;
  }

  .nav-label {
    flex: 1;
  }

  .nav-badge {
    background: var(--danger-color);
    color: #fff;
    font-size: 10px;
    font-weight: 600;
    padding: 1px 5px;
    border-radius: 10px;
    min-width: 16px;
    text-align: center;
  }
}

.sidebar-footer {
  padding: 14px 10px;
  border-top: 1px solid rgba(255,255,255,0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;

  .user-info {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;

    .user-avatar {
      width: 30px;
      height: 30px;
      background: rgba(255,255,255,0.15);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 16px;
    }

    .user-name {
      color: var(--sidebar-text);
      font-size: 13px;
    }

    .user-arrow {
      color: var(--sidebar-text-muted);
      font-size: 12px;
    }
  }

  .menu-icon {
    color: var(--sidebar-text-muted);
    font-size: 18px;
    cursor: pointer;

    &:hover {
      color: #fff;
    }
  }
}

.main-content {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: var(--page-bg);
}
</style>
