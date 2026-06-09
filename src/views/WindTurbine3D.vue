<template>
  <div class="turbine-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="header-left">
        <h1 class="page-title">
          <span class="title-icon">⚡</span>
          三维风机监测
        </h1>
        <div class="turbine-selector">
          <span class="selector-label">当前风机</span>
          <div class="turbine-tabs">
            <span
              v-for="t in towerList"
              :key="t.parentName"
              class="turbine-tab"
              :class="{ active: currentParentName === t.parentName, [t.status]: true }"
              @click="selectTurbine(t.parentName)"
            >
              <span class="tab-dot" :class="t.status || 'normal'"></span>
              {{ t.parentName }}
            </span>
            <span
              v-for="t in towerList"
              :key="t.parentName"
              class="turbine-tab"
             
              @click="selectTurbine(t.parentName)"
            >
              <span class="tab-dot" :class="t.status || 'warning'"></span>
              {{ "塔车：2k-11" }}
            </span>
            
          </div>
        </div>
      </div>
      <div class="header-right">
        <div class="running-status">
          <div class="pulse-ring"></div>
          <span class="status-text">运行中</span>
        </div>
        <!-- <div class="wind-speed">
          <span class="ws-icon">风速</span>
          <span class="ws-val">{{ windSpeed }}</span>
          <span class="ws-unit">m/s</span>
        </div>
        <div class="rpm-display">
          <span class="rpm-label">转速</span>
          <span class="rpm-val">{{ rpm }}</span>
          <span class="rpm-unit">rpm</span>
        </div> -->
      </div>
    </div>

    <!-- Main Layout -->
    <div class="main-layout">
      <!-- 3D Viewport -->
      <div class="viewport-panel">
        <div class="viewport-label">3D 风机模型 · 点击传感器节点查看数据</div>
        <div ref="threeContainer" class="three-canvas"></div>

        <!-- 3D Controls hint -->
        <div class="controls-hint">
          <span>🖱 拖拽旋转</span>
          <span>滚轮缩放</span>
          <span>右键平移</span>
        </div>

        <!-- Sensor tooltip -->
        <div v-if="hoveredSensor" class="sensor-tooltip" :style="tooltipStyle">
          <div class="tt-header">
            <span class="tt-dot" :class="hoveredSensor.status || 'normal'"></span>
            {{ hoveredSensor.name }}
          </div>
          <!-- <div class="tt-row"><span>位置</span><span>{{ sensorCountList }}</span></div> -->
          <div class="tt-row"><span>编号</span><span>{{ sensorCountList.find(s => s.id === hoveredSensor.id)?.id || '' }}</span></div>
          <div class="tt-row"><span>加速度X</span><span>{{ hoveredSensor.currentAccx }} m/s²</span></div>
          <div class="tt-row"><span>加速度Y</span><span>{{ hoveredSensor.currentAccy }} m/s²</span></div>
          <div class="tt-row"><span>加速度Z</span><span>{{ hoveredSensor.currentAccz }} m/s²</span></div>
          <div class="tt-row"><span>倾角X</span><span>{{ hoveredSensor.currentX }}°</span></div>
          <div class="tt-row"><span>倾角Y</span><span>{{ hoveredSensor.currentY }}°</span></div>
          <div class="tt-row"><span>倾角Z</span><span>{{ hoveredSensor.currentZ }}°</span></div>
          <!-- <div class="tt-row"><span>最新时间</span><span>{{ hoveredSensor.echarts. }}</span></div> -->
        </div>
      </div>

      <!-- Right Panel: Sensor Data -->
      <div class="data-panel">
        <!-- Sensor Cards -->
        <div class="sensor-cards">
          <div
            v-for="sensor in sensorCountList"
            :key="sensor.id"
            class="sensor-card"
            :class="{ active: activeSensor === sensor.id, [sensor.status]: sensor.status }"
            @click="selectSensor(sensor.id)"
          >
            <div class="sc-header">
              <div class="sc-indicator" :class="sensor.status || 'normal'"></div>
              <span class="sc-name">{{ sensor.name }}</span>
              <span class="sc-position">单位 {{ "m/s²  |  ° "}}</span>
            </div>
            <div class="sc-metrics">
              <div class="sc-metric">
                <span class="m-label">加速度(X轴)</span>
                <span class="m-val">{{ sensor.currentAccx }}</span>
                <!-- <span class="m-unit">m/s²</span> -->
              </div>
              <div class="sc-metric">
                <span class="m-label">加速度(Y轴)</span>
                <span class="m-val">{{ sensor.currentAccy }}</span>
                <!-- <span class="m-unit">m/s²</span> -->
              </div>
              <div class="sc-metric">
                <span class="m-label">加速度(Z轴)</span>
                <span class="m-val">{{ sensor.currentAccz }}</span>
                <!-- <span class="m-unit">m/s²</span> -->
              </div>
              <!-- <div class="sc-metric">
                <span class="m-label">温度</span>
                <span class="m-val">{{ sensor.temp }}</span>
                <span class="m-unit">°C</span>
              </div> -->
            </div>
            <div class="sc-metrics">
              <div class="sc-metric">
                <span class="m-label">倾角(X轴)</span>
                <span class="m-val">{{ sensor.currentX }}</span>
                <!-- <span class="m-unit">°</span> -->
              </div>
              <div class="sc-metric">
                <span class="m-label">倾角(Y轴)</span>
                <span class="m-val">{{ sensor.currentY }}</span>
                <!-- <span class="m-unit">°</span> -->
              </div>
              <div class="sc-metric">
                <span class="m-label">倾角(Z轴)</span>
                <span class="m-val">{{ sensor.currentZ }}</span>
                <!-- <span class="m-unit">°</span> -->
              </div>
              <!-- <div class="sc-metric">
                <span class="m-label">温度</span>
                <span class="m-val">{{ sensor.temp }}</span>
                <span class="m-unit">°C</span>
              </div> -->
            </div>
            <!-- <div class="sc-status-bar">
              <div class="status-fill" :class="sensor.status" :style="{ width: sensor.health + '%' }"></div>
            </div>
            <div class="sc-status-label">设备健康度 {{ sensor.health }}%</div> -->
          </div>
        </div>

        <!-- Active Sensor Charts -->
        <div class="charts-section">
          <div class="chart-block">
            <div class="chart-label">
              <span class="cl-dot"></span>
              加速度实时趋势 ( m/s² )
              <!-- <span class="cl-sensor">{{ activeSensorData?.name }}</span> -->
            </div>
            <div ref="accelChart" class="mini-chart"></div>
          </div>
          <div class="chart-block">
            <div class="chart-label">
              <span class="cl-dot tilt"></span>
              倾角实时趋势 ( ° )
              <!-- <span class="cl-sensor">{{ activeSensorData?.name }}</span> -->
            </div>
            <div ref="tiltChart" class="mini-chart"></div>
          </div>
          <!-- <div class="chart-block half-charts">
            <div class="half-chart">
              <div class="chart-label"><span class="cl-dot temp"></span>温度</div>
              <div ref="tempChart" class="mini-chart-sm"></div>
            </div>
            <div class="half-chart">
              <div class="chart-label"><span class="cl-dot freq"></span>振动频谱</div>
              <div ref="freqChart" class="mini-chart-sm"></div>
            </div>
          </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import * as THREE from 'three'
import * as echarts from 'echarts'
import { getBaseList, getAccelerationList, getTiltList, exportAccelerationData, exportTiltData, getAccelerationTrend, getTiltTrend, getSensorDataRatio, getStatsData } from '@/axios/datamonitor.js'


// ─── State ───────────────────────────────────────────────────────────────────
const threeContainer = ref(null)
const accelChart = ref(null)
const tiltChart = ref(null)
// const tempChart = ref(null)
// const freqChart = ref(null)

// const selectedTurbine = ref('T-01')
const currentTowerId = ref('')
const currentParentName = ref('')
const activeSensor = ref('')
const hoveredSensor = ref(null)
const tooltipStyle = ref({ left: '0px', top: '0px' })
const windSpeed = ref(8.4)
const rpm = ref(12.3)

const turbines = [
  // { id: 'T-01', name: '风机 T-01', status: 'normal' },
  // { id: 'T-02', name: '风机 T-02', status: 'warning' },
  // { id: 'T-03', name: '风机 T-03', status: 'normal' },
]
const towerList = ref([])
const sensorCountList = ref([])

// Sensor definitions
// const sensorList = ref([
//   {
//     id: 'S-bottom', name: '底部传感器', position: '塔基 4m',
//     ax: 0.012, ay: -0.004, az: 0.001, tiltX: 0.45, tiltY: -0.32, temp: 28.5,
//     status: 'normal', health: 90
//   },
//   {
//     id: 'S-middle', name: '中部传感器', position: '塔身 90m',
//     ax: 0.034, ay: -0.021, az: 0.003, tiltX: 0.78, tiltY: -0.51, temp: 31.2,
//     status: 'normal', health: 95
//   },
//   {
//     id: 'S-top', name: '顶部传感器', position: '机舱 10m',
//     ax: 0.156, ay: -0.089, az: 0.012, tiltX: 1.24, tiltY: -0.87, temp: 45.6,
//     status: 'warning', health: 72
//   }
// ])

// const activeSensorData = computed(() =>
//   sensorList.value.find(s => s.id === activeSensor.value)
// )

// ─── Three.js Scene ──────────────────────────────────────────────────────────
let renderer, scene, camera, animFrameId
let bladeGroup, sensorMeshes = []
let raycaster, mouse
let controls // simple orbit

const initThree = () => {
  const container = threeContainer.value
  const w = container.clientWidth
  const h = container.clientHeight

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(w, h)
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.2
  container.appendChild(renderer.domElement)

  // Scene
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0a1628)
  scene.fog = new THREE.FogExp2(0x0a1628, 0.008)

  // Camera
  camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 2000)
  camera.position.set(60, 50, 100)
  camera.lookAt(0, 40, 0)

  // Lights
  const ambient = new THREE.AmbientLight(0x1a3a6e, 1.5)
  scene.add(ambient)

  const dirLight = new THREE.DirectionalLight(0x6eb5ff, 2.5)
  dirLight.position.set(50, 100, 50)
  dirLight.castShadow = true
  dirLight.shadow.mapSize.set(2048, 2048)
  dirLight.shadow.camera.near = 1
  dirLight.shadow.camera.far = 500
  dirLight.shadow.camera.left = -100
  dirLight.shadow.camera.right = 100
  dirLight.shadow.camera.top = 150
  dirLight.shadow.camera.bottom = -100
  scene.add(dirLight)

  const rimLight = new THREE.DirectionalLight(0x00d4ff, 0.8)
  rimLight.position.set(-50, 30, -50)
  scene.add(rimLight)

  const groundLight = new THREE.HemisphereLight(0x1a3a6e, 0x0d1f3a, 0.6)
  scene.add(groundLight)

  // Ground
  buildGround()

  // Wind turbine
  // buildTurbine()

  // Grid
  buildGrid()

  // Stars
  buildStars()

  // Mouse & Raycaster
  raycaster = new THREE.Raycaster()
  mouse = new THREE.Vector2()

  // Simple orbit controls
  setupOrbitControls()

  // Resize
  window.addEventListener('resize', onResize)

  // Mouse move for hover
  container.addEventListener('mousemove', onMouseMove)
  container.addEventListener('click', onMouseClick)

  animate()
}

const buildGround = () => {
  // Ground plane
  const geo = new THREE.CircleGeometry(200, 64)
  const mat = new THREE.MeshLambertMaterial({
    color: 0x0d2140,
    transparent: true,
    opacity: 0.9
  })
  const ground = new THREE.Mesh(geo, mat)
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  // Concentric rings
  for (let r = 20; r <= 160; r += 20) {
    const ringGeo = new THREE.RingGeometry(r - 0.15, r + 0.15, 128)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x1565d8,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 0.05
    scene.add(ring)
  }
}

const buildGrid = () => {
  const grid = new THREE.GridHelper(300, 30, 0x1565d8, 0x0d2a50)
  grid.position.y = 0.1
  grid.material.transparent = true
  grid.material.opacity = 0.3
  scene.add(grid)
}

const buildStars = () => {
  const geo = new THREE.BufferGeometry()
  const count = 800
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 800
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const mat = new THREE.PointsMaterial({ color: 0x88aacc, size: 0.4, transparent: true, opacity: 0.6 })
  scene.add(new THREE.Points(geo, mat))
}

const buildTurbine = () => {
  const turbineGroup = new THREE.Group()

  // ── Tower (tapered cylinder) ──
  const towerMat = new THREE.MeshPhongMaterial({
    // color: 0xd0dce8,
    // specular: 0x446688,
    // shininess: 60,
    // flatShading: false
    color: 0xffffff,
    roughness: 0.15,
    metalness: 0.05,
    clearcoat: 0.6,
    clearcoatRoughness: 0.1
  })

  // Segmented tower for realistic tapering
  const towerHeight = 80
  const towerSegs = 12
  const towerGeo = new THREE.CylinderGeometry(1.8, 3.5, towerHeight, towerSegs, 8)

  // Add slight texture variation
  const towerMesh = new THREE.Mesh(towerGeo, towerMat)
  towerMesh.position.y = towerHeight / 2
  towerMesh.castShadow = true
  towerMesh.receiveShadow = true
  turbineGroup.add(towerMesh)

  // Tower edge lines
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x5588bb, transparent: true, opacity: 0.3 })
  const edgeGeo = new THREE.EdgesGeometry(towerGeo)
  const edges = new THREE.LineSegments(edgeGeo, edgeMat)
  edges.position.y = towerHeight / 2
  turbineGroup.add(edges)

  // ── Nacelle (machine room at top) ──
  const nacelleGeo = new THREE.BoxGeometry(8, 4, 5)
  const nacelleMat = new THREE.MeshPhongMaterial({
    color: 0xc8d8e8,
    specular: 0x446688,
    shininess: 80
  })
  const nacelle = new THREE.Mesh(nacelleGeo, nacelleMat)
  nacelle.position.y = towerHeight + 2
  nacelle.castShadow = true
  turbineGroup.add(nacelle)

  // Nacelle dome top  上部椭圆
  const domeGeo = new THREE.CylinderGeometry(2, 2.5, 2, 16)
  const domeMesh = new THREE.Mesh(domeGeo, nacelleMat)
  domeMesh.position.set(0, towerHeight , 0)
  turbineGroup.add(domeMesh)

  // ── Hub ──
  const hubGeo = new THREE.SphereGeometry(3, 16, 12)
  const hubMat = new THREE.MeshPhongMaterial({
    color: 0xe0eaf4,
    specular: 0x6699cc,
    shininess: 100
  })
  const hub = new THREE.Mesh(hubGeo, hubMat)
  hub.position.set(5, towerHeight + 2, 0)
  hub.castShadow = true
  turbineGroup.add(hub)

  // ── Blades ──
  bladeGroup = new THREE.Group()
  // bladeGroup.position.set(5, towerHeight + 2, 0)
  bladeGroup.position.set(8, towerHeight + 2, 0)

    // 叶轮平面垂直于地面
    bladeGroup.rotation.y = Math.PI / 2

  const bladeMat = new THREE.MeshPhongMaterial({
    // color: 0xf0f5fa,
    // specular: 0x88aacc,
    // shininess: 120,
    // side: THREE.DoubleSide,
    // transparent: true,
    // opacity: 0.92
    color: 0xffffff,
  roughness: 0.05,
  metalness: 0,
  transmission: 0,
  clearcoat: 1,
  side: THREE.DoubleSide
  })

  for (let i = 0; i < 3; i++) {
    const bladeGroup_i = new THREE.Group()

    // Build blade as tapered shape
    const bladeLen = 42
    const pts = []
    for (let j = 0; j <= 20; j++) {
      const t = j / 20
      const width = 2.5 * (1 - t * 0.85) + 0.3
      const twist = t * 0.15
      pts.push(new THREE.Vector3(0, t * bladeLen, 0))
    }

    // Blade using ExtrudeGeometry for a proper airfoil look
    const shape = new THREE.Shape()
    shape.moveTo(-1.5, 0)
    shape.bezierCurveTo(-1.5, 1.5, 1.5, 1.5, 1.5, 0)
    shape.bezierCurveTo(1.5, -0.3, -1.5, -0.3, -1.5, 0)

    const extrudeSettings = {
      steps: 30,
      depth: bladeLen,
      bevelEnabled: false,
      extrudePath: new THREE.CatmullRomCurve3(
        Array.from({ length: 10 }, (_, k) => {
          const t = k / 9
          const width = 1 - t * 0.9
          return new THREE.Vector3(Math.sin(t * 0.3) * 0.5, 0, t * bladeLen)
        })
      )
    }

    // Simplified tapered blade
    const bladeGeo = new THREE.CylinderGeometry(0.1, 1.8, bladeLen, 8, 8, false)

    // Deform to look like a blade
    const pos = bladeGeo.attributes.position
    for (let v = 0; v < pos.count; v++) {
      const y = pos.getY(v)
      const normalizedY = (y + bladeLen / 2) / bladeLen
      const scale = 1 - normalizedY * 0.92
      const x = pos.getX(v)
      const z = pos.getZ(v)
      // Flatten blade
      pos.setZ(v, z * 0.25)
      // Add twist
      const angle = normalizedY * 0.4
      const nx = x * Math.cos(angle) - z * Math.sin(angle)
      const nz = x * Math.sin(angle) + z * Math.cos(angle)
      pos.setX(v, nx)
      pos.setZ(v, nz * 0.25)
    }
    bladeGeo.computeVertexNormals()

    const blade = new THREE.Mesh(bladeGeo, bladeMat)
    blade.rotation.z = Math.PI / 2
    blade.position.x = bladeLen / 2 + 3

    bladeGroup_i.add(blade)
    bladeGroup_i.rotation.z = (i * Math.PI * 2) / 3 + Math.PI / 6

    // Blade root connector
    const connGeo = new THREE.CylinderGeometry(1.2, 1.5, 3, 12)
    const conn = new THREE.Mesh(connGeo, hubMat)
    conn.rotation.z = Math.PI / 2
    conn.position.x = 1.5
    bladeGroup_i.add(conn)

    bladeGroup.add(bladeGroup_i)
  }

  turbineGroup.add(bladeGroup)

  // ── Rotating shaft visual ──
  const shaftGeo = new THREE.CylinderGeometry(0.5, 0.5, 3, 12)
  const shaft = new THREE.Mesh(shaftGeo, hubMat)
  shaft.rotation.z = Math.PI / 2
  shaft.position.set(3.5, towerHeight + 2, 0)
  turbineGroup.add(shaft)

  // ── Base foundation ──
  const foundGeo = new THREE.CylinderGeometry(5, 7, 2, 16)
  const foundMat = new THREE.MeshPhongMaterial({ color: 0x708090, specular: 0x334455, shininess: 20 })
  const found = new THREE.Mesh(foundGeo, foundMat)
  found.position.y = 1
  found.receiveShadow = true
  turbineGroup.add(found)

  // ── Sensor Nodes ──
  buildSensorNodes(turbineGroup)

  scene.add(turbineGroup)
}
//构建传感器
const buildSensorNodes = (parent) => {
  // const sensorPositions = [
  //   { id: 'S-bottom', y: 10, label: '底部传感器', color: 0x00ff88 },
  //   { id: 'S-middle', y: 70, label: '中部传感器', color: 0x00aaff },
  //   { id: 'S-top', y: 82, label: '顶部传感器', color: 0xffaa00 }, 
  // ]
  const sensorPositions = sensorCountList.value.map((s,i) => ({
    id: s.id,
    y: i == 0 ? 82 : i == 1 ? 70 : 10,
    label: s.name,
    color: s.status === 'warning' ? 0xffaa00 : 0x00aaff
  }))
  sensorPositions.forEach(sp => {
    const group = new THREE.Group()
    group.userData = { sensorId: sp.id }

    // Outer ring
    const ringGeo = new THREE.TorusGeometry(3.5, 0.15, 12, 48)
    const ringMat = new THREE.MeshBasicMaterial({ color: sp.color, transparent: true, opacity: 0.8 })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 2
    group.add(ring)

    // Inner sphere
    const sphereGeo = new THREE.SphereGeometry(0.8, 16, 12)
    const sphereMat = new THREE.MeshPhongMaterial({
      color: sp.color,
      emissive: sp.color,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.9
    })
    const sphere = new THREE.Mesh(sphereGeo, sphereMat)
    sphere.userData = { sensorId: sp.id }
    group.add(sphere)

    // Pulse ring (animated via userData)
    const pulseGeo = new THREE.RingGeometry(2, 2.2, 32)
    const pulseMat = new THREE.MeshBasicMaterial({ color: sp.color, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
    const pulse = new THREE.Mesh(pulseGeo, pulseMat)
    pulse.rotation.x = Math.PI / 2
    pulse.userData = { isPulse: true }
    group.add(pulse)

    // Glowing aura
    const auraGeo = new THREE.SphereGeometry(1.6, 16, 12)
    const auraMat = new THREE.MeshBasicMaterial({ color: sp.color, transparent: true, opacity: 0.15 })
    group.add(new THREE.Mesh(auraGeo, auraMat))

    // Horizontal line to tower
    const linePts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(-4, 0, 0)]
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePts)
    const lineMat = new THREE.LineBasicMaterial({ color: sp.color, transparent: true, opacity: 0.5 })
    group.add(new THREE.Line(lineGeo, lineMat))

    group.position.set(5, sp.y, 0)
    sensorMeshes.push(group)
    parent.add(group)
  })
}

let orbitState = { active: false, button: 0, startX: 0, startY: 0, theta: Math.PI / 6, phi: Math.PI / 4, radius: 140, targetX: 0, targetY: 40 }

const setupOrbitControls = () => {
  const canvas = renderer.domElement

  canvas.addEventListener('mousedown', (e) => {
    orbitState.active = true
    orbitState.button = e.button
    orbitState.startX = e.clientX
    orbitState.startY = e.clientY
    e.preventDefault()
  })

  canvas.addEventListener('mousemove', (e) => {
    if (!orbitState.active) return
    const dx = e.clientX - orbitState.startX
    const dy = e.clientY - orbitState.startY
    orbitState.startX = e.clientX
    orbitState.startY = e.clientY

    if (orbitState.button === 0) {
      orbitState.theta -= dx * 0.005
      orbitState.phi = Math.max(0.1, Math.min(Math.PI / 2.2, orbitState.phi - dy * 0.005))
    } else if (orbitState.button === 2) {
      orbitState.targetX -= dx * 0.1
      orbitState.targetY += dy * 0.1
    }
  })

  canvas.addEventListener('mouseup', () => { orbitState.active = false })
  canvas.addEventListener('mouseleave', () => { orbitState.active = false })

  canvas.addEventListener('wheel', (e) => {
    orbitState.radius = Math.max(40, Math.min(300, orbitState.radius + e.deltaY * 0.15))
  }, { passive: true })

  canvas.addEventListener('contextmenu', (e) => e.preventDefault())
}

const updateCamera = () => {
  const { theta, phi, radius, targetX, targetY } = orbitState
  camera.position.set(
    targetX + radius * Math.sin(phi) * Math.sin(theta),
    targetY + radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.cos(theta)
  )
  camera.lookAt(targetX, targetY, 0)
}

let clock = new THREE.Clock()

const animate = () => {
  animFrameId = requestAnimationFrame(animate)
  const t = clock.getElapsedTime()

  // Rotate blades
  if (bladeGroup) {
    // bladeGroup.rotation.x += 0.008
    bladeGroup.rotation.z -= 0.008
  }

  // Animate sensor pulses
  sensorMeshes.forEach((sg, i) => {
    sg.children.forEach(child => {
      if (child.userData.isPulse) {
        const scale = 1 + 0.4 * Math.sin(t * 2 + i * 1.5)
        child.scale.set(scale, scale, scale)
        child.material.opacity = 0.6 - 0.4 * Math.abs(Math.sin(t * 2 + i * 1.5))
      }
    })
    // Highlight active sensor
    const isActive = sg.userData.sensorId === activeSensor.value
    sg.scale.setScalar(isActive ? 1.2 : 1.0)
  })

  updateCamera()
  renderer.render(scene, camera)
}

const onResize = () => {
  if (!threeContainer.value) return
  const w = threeContainer.value.clientWidth
  const h = threeContainer.value.clientHeight
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  renderer.setSize(w, h)
}

const onMouseMove = (e) => {
  const rect = threeContainer.value.getBoundingClientRect()
  mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1

  raycaster.setFromCamera(mouse, camera)
  const allMeshes = []
  sensorMeshes.forEach(sg => sg.children.forEach(c => { if (c.isMesh) allMeshes.push(c) }))
  const hits = raycaster.intersectObjects(allMeshes)

  if (hits.length > 0) {
    const obj = hits[0].object
    const sensorId = obj.userData.sensorId || obj.parent?.userData.sensorId
    if (sensorId) {
      // const sensor = sensorList.value.find(s => s.id === sensorId)
      const sensor = sensorCountList.value.find(s => s.id === sensorId)
      hoveredSensor.value = sensor
      tooltipStyle.value = {
        left: (e.clientX - rect.left + 14) + 'px',
        top: (e.clientY - rect.top - 60) + 'px'
      }
      renderer.domElement.style.cursor = 'pointer'
    }
  } else {
    hoveredSensor.value = null
    renderer.domElement.style.cursor = 'default'
  }
}


const onMouseClick = (e) => {
  // const rect = threeContainer.value.getBoundingClientRect()
  // mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
  // mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
  // raycaster.setFromCamera(mouse, camera)
  // const allMeshes = []
  // sensorMeshes.forEach(sg => sg.children.forEach(c => { if (c.isMesh) allMeshes.push(c) }))
  // const hits = raycaster.intersectObjects(allMeshes)
  // if (hits.length > 0) {
  //   const sensorId = hits[0].object.userData.sensorId || hits[0].object.parent?.userData.sensorId
  //   if (sensorId) selectSensor(sensorId)
  // }
}

// ─── ECharts ─────────────────────────────────────────────────────────────────
let accelEChart, tiltEChart, tempEChart, freqEChart
let dataTimer

const CHART_COLORS = {
  blue: '#3b82f6',
  green: '#22c55e',
  orange: '#f59e0b',
  red: '#ef4444',
  cyan: '#06b6d4',
  grid: 'rgba(255,255,255,0.06)',
  // text: 'rgba(255,255,255,0.45)'
  text: 'rgba(255,255,255,1)'
}

// Sliding window data
let accelHistory = { time: [], x: [], y: [] }
let tiltHistory = { time: [], x: [], y: [] }
let tempHistory = { time: [], val: [] }

const initCharts = () => {
  // Pre-fill history
  // for (let i = 30; i >= 0; i--) {
  //   const t = new Date(Date.now() - i * 1000)
  //   const ts = t.toTimeString().substring(0, 8)
  //   accelHistory.time.push(ts)
  //   accelHistory.x.push(+(Math.random() * 0.04 - 0.01).toFixed(4))
  //   accelHistory.y.push(+(Math.random() * 0.03 - 0.015).toFixed(4))
  //   tiltHistory.time.push(ts)
  //   tiltHistory.x.push(+(0.3 + Math.random() * 0.5).toFixed(3))
  //   tiltHistory.y.push(+(-0.3 - Math.random() * 0.3).toFixed(3))
  //   tempHistory.time.push(ts)
  //   tempHistory.val.push(+(28 + Math.random() * 20).toFixed(1))
  // }

  accelEChart = echarts.init(accelChart.value)
  tiltEChart = echarts.init(tiltChart.value)
  // tempEChart = echarts.init(tempChart.value)
  // freqEChart = echarts.init(freqChart.value)

  updateAccelChart()
  updateTiltChart()
  // updateTempChart()
  // initFreqChart()

  // Live updates
  // dataTimer = setInterval(() => {
  //   const ts = new Date().toTimeString().substring(0, 8)
  //   const s = activeSensorData.value

  //   accelHistory.time.push(ts)
  //   accelHistory.x.push(+(s.ax + (Math.random() - 0.5) * 0.02).toFixed(4))
  //   accelHistory.y.push(+(s.ay + (Math.random() - 0.5) * 0.015).toFixed(4))
  //   if (accelHistory.time.length > 40) { accelHistory.time.shift(); accelHistory.x.shift(); accelHistory.y.shift() }

  //   tiltHistory.time.push(ts)
  //   tiltHistory.x.push(+(s.tiltX + (Math.random() - 0.5) * 0.1).toFixed(3))
  //   tiltHistory.y.push(+(s.tiltY + (Math.random() - 0.5) * 0.08).toFixed(3))
  //   if (tiltHistory.time.length > 40) { tiltHistory.time.shift(); tiltHistory.x.shift(); tiltHistory.y.shift() }

  //   tempHistory.time.push(ts)
  //   tempHistory.val.push(+(s.temp + (Math.random() - 0.5) * 2).toFixed(1))
  //   if (tempHistory.time.length > 40) { tempHistory.time.shift(); tempHistory.val.shift() }

  //   // Slightly update sensor values
  //   sensorList.value.forEach(sen => {
  //     sen.ax = +((sen.ax + (Math.random() - 0.5) * 0.002)).toFixed(4)
  //     sen.tiltX = +((sen.tiltX + (Math.random() - 0.5) * 0.01)).toFixed(3)
  //     sen.temp = +((sen.temp + (Math.random() - 0.5) * 0.3)).toFixed(1)
  //   })

  //   updateAccelChart()
  //   updateTiltChart()
  //   updateTempChart()

  //   // Wind speed / rpm
  //   windSpeed.value = +(windSpeed.value + (Math.random() - 0.5) * 0.2).toFixed(1)
  //   rpm.value = +(rpm.value + (Math.random() - 0.5) * 0.1).toFixed(1)
  // }, 1500)
}

const darkChartBase = () => ({
  backgroundColor: 'transparent',
  grid: { top: 24, right: 10, bottom: 22, left: 48 },
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(10,22,40,0.95)',
    borderColor: 'rgba(59,130,246,0.4)',
    textStyle: { color: '#e2e8f0', fontSize: 11 }
  },
  xAxis: {
    type: 'category',
    axisLine: { lineStyle: { color: CHART_COLORS.grid } },
    axisTick: { show: false },
    axisLabel: { color: CHART_COLORS.text, fontSize: 10, interval: 7 },
    splitLine: { show: false }
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: CHART_COLORS.text, fontSize: 10 },
    splitLine: { lineStyle: { color: CHART_COLORS.grid, type: 'dashed' } },
    axisLine: { show: false },
    axisTick: { show: false }
  }
})

const updateAccelChart = () => {
  if (!accelEChart) return
  const base = darkChartBase()
  accelEChart.setOption({
    ...base,
    legend: {
      data: ['X轴', 'Y轴', 'Z轴'],
      textStyle: { color: CHART_COLORS.text, fontSize: 10 },
      right: 0, top: 0, itemWidth: 10, itemHeight: 3
    },
    xAxis: { ...base.xAxis, data: sensorCountList.value.find(s => s.id === activeSensor.value)?.echartsData.accel.map(d => d.time) || [] },
    series: [
      {
        name: 'X轴', type: 'line', data: sensorCountList.value.find(s => s.id === activeSensor.value)?.echartsData.accel.map(d => d.currentAccx) || [],
        symbol: 'none', lineStyle: { color: CHART_COLORS.blue, width: 1.5 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(59,130,246,0.25)' },
          { offset: 1, color: 'rgba(59,130,246,0)' }
        ])},
        smooth: true
      },
      {
        name: 'Y轴', type: 'line', data: sensorCountList.value.find(s => s.id === activeSensor.value)?.echartsData.accel.map(d => d.currentAccy) || [],
        symbol: 'none', lineStyle: { color: CHART_COLORS.green, width: 1.5 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(34,197,94,0.2)' },
          { offset: 1, color: 'rgba(34,197,94,0)' }
        ])},
        smooth: true
      },
      {
        name: 'Z轴', type: 'line', data: sensorCountList.value.find(s => s.id === activeSensor.value)?.echartsData.accel.map(d => d.currentAccz) || [],
        symbol: 'none', lineStyle: { color: CHART_COLORS.purple, width: 1.5 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(34,197,94,0.2)' },
          { offset: 1, color: 'rgba(34,197,94,0)' }
        ])},
        smooth: true
      }
    ]
  })
}

const updateTiltChart = () => {
  if (!tiltEChart) return
  const base = darkChartBase()
  tiltEChart.setOption({
    ...base,
    legend: {
      data: ['X倾角', 'Y倾角', 'Z倾角'],
      textStyle: { color: CHART_COLORS.text, fontSize: 10 },
      right: 0, top: 0, itemWidth: 10, itemHeight: 3
    },
    xAxis: { ...base.xAxis, data: sensorCountList.value.find(s => s.id === activeSensor.value)?.echartsData.tilt.map(d => d.time) || [] },
    series: [
      {
        name: 'X倾角', type: 'line', data: sensorCountList.value.find(s => s.id === activeSensor.value)?.echartsData.tilt.map(d => d.currentX) || [],
        symbol: 'none', lineStyle: { color: CHART_COLORS.cyan, width: 1.5 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(6,182,212,0.25)' },
          { offset: 1, color: 'rgba(6,182,212,0)' },

        ])},
        color: CHART_COLORS.cyan,
        smooth: true
      },
      {
        name: 'Y倾角', type: 'line', data: sensorCountList.value.find(s => s.id === activeSensor.value)?.echartsData.tilt.map(d => d.currentY) || [],
        symbol: 'none', lineStyle: { color: CHART_COLORS.orange, width: 1.5 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          // { offset: 0, color: 'rgba(245,158,11,0.25)' },
          // { offset: 1, color: 'rgba(245,158,11,0)' }
        ])},
        color: CHART_COLORS.orange,
        smooth: true
      },
      {
        name: 'Z倾角', type: 'line', data: sensorCountList.value.find(s => s.id === activeSensor.value)?.echartsData.tilt.map(d => d.currentZ) || [],
        symbol: 'none', lineStyle: { color: CHART_COLORS.red, width: 1.5 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          // { offset: 0, color: 'rgba(239,68,0,0.25)' },
          // { offset: 1, color: 'rgba(239,68,0,0)' }
        ])},
        color: CHART_COLORS.red,
        smooth: true
      }
    ]
  })
}

const updateTempChart = () => {
  if (!tempEChart) return
  const base = darkChartBase()
  tempEChart.setOption({
    ...base,
    grid: { top: 8, right: 8, bottom: 18, left: 38 },
    xAxis: { ...base.xAxis, data: tempHistory.time },
    yAxis: { ...base.yAxis},
    series: [{
      type: 'line', data: tempHistory.val,
      symbol: 'none',
      lineStyle: { color: CHART_COLORS.orange, width: 1.5 },
      areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: 'rgba(245,158,11,0.3)' },
        { offset: 1, color: 'rgba(245,158,11,0)' }
      ])},
      smooth: true
    }]
  })
}

const initFreqChart = () => {
  if (!freqEChart) return
  const freqs = Array.from({ length: 20 }, (_, i) => `${(i * 2.5).toFixed(1)}Hz`)
  const vals = Array.from({ length: 20 }, () => +(Math.random() * 0.08 + 0.005).toFixed(4))
  // Add fundamental and harmonics
  vals[1] = 0.12; vals[2] = 0.08; vals[4] = 0.05
  freqEChart.setOption({
    backgroundColor: 'transparent',
    grid: { top: 8, right: 8, bottom: 18, left: 38 },
    xAxis: {
      type: 'category', data: freqs,
      axisLabel: { color: CHART_COLORS.text, fontSize: 9, interval: 4 },
      axisLine: { lineStyle: { color: CHART_COLORS.grid } },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: CHART_COLORS.text, fontSize: 9 },
      splitLine: { lineStyle: { color: CHART_COLORS.grid, type: 'dashed' } },
      axisLine: { show: false }, axisTick: { show: false }
    },
    series: [{
      type: 'bar', data: vals,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#3b82f6' },
          { offset: 1, color: 'rgba(59,130,246,0.2)' }
        ]),
        borderRadius: [2, 2, 0, 0]
      }
    }]
  })
}

// ─── Interactions ─────────────────────────────────────────────────────────────
const selectTurbine = (name) => {
  // selectedTurbine.value = id
  currentParentName.value = name
}

const selectSensor = (id) => {
  activeSensor.value = id
  // Reset histories for new sensor
  // const s = sensorList.value.find(s => s.id === id)
  // accelHistory = { time: [], x: [], y: [] }
  // tiltHistory = { time: [], x: [], y: [] }
  // tempHistory = { time: [], val: [] }
  // for (let i = 20; i >= 0; i--) {
  //   const ts = new Date(Date.now() - i * 1000).toTimeString().substring(0, 8)
  //   accelHistory.time.push(ts); accelHistory.x.push(+(s.ax + (Math.random() - 0.5) * 0.02).toFixed(4)); accelHistory.y.push(+(s.ay + (Math.random() - 0.5) * 0.015).toFixed(4))
  //   tiltHistory.time.push(ts); tiltHistory.x.push(+(s.tiltX + (Math.random() - 0.5) * 0.1).toFixed(3)); tiltHistory.y.push(+(s.tiltY + (Math.random() - 0.5) * 0.08).toFixed(3))
  //   tempHistory.time.push(ts); tempHistory.val.push(+(s.temp + (Math.random() - 0.5) * 2).toFixed(1))
  // }
  updateAccelChart(); 
  updateTiltChart(); 
  // updateTempChart()
}
//获取传感器数据
const getSersorData = async () => {
  let curSnList = towerList.value.find(t => t.parentName === currentParentName.value)?.resps.map(r => r.sn) || []
  let curNameList = towerList.value.find(t => t.parentName === currentParentName.value)?.resps.map(r => r.name) || []
  if (!curSnList.length) return
  
  // let arr = curSnList.map((item) => {
  //   return getStatsData({sn: item})
  // })
  //加速度和倾角数据分开请求，减少接口响应时间
  let acceleList = curSnList.map((item) => {
    return getAccelerationTrend({sn: item})
  })
  let iclinList = curSnList.map((item) => {
    return getTiltTrend({sn: item})
  })
  Promise.all([...acceleList, ...iclinList]).then(res => {
    console.log('加速度和倾角数据:', res)
    // 这里可以将 res 处理后赋值给 sensorList 或其他状态变量
    const data = curSnList.map((sn, i) => {
      const accData = res[i] // 加速度数据
      const tiltData = res[i + curSnList.length] // 倾角数据
      return {
        id: sn,
        name: curNameList[i],
        currentAccx: accData.data[accData.data.length - 1]?.currentAccx,
        currentAccy: accData.data[accData.data.length - 1]?.currentAccy,
        currentAccz: accData.data[accData.data.length - 1]?.currentAccz,
        currentX: tiltData.data[tiltData.data.length - 1]?.currentX,
        currentY: tiltData.data[tiltData.data.length - 1]?.currentY,
        currentZ: tiltData.data[tiltData.data.length - 1]?.currentZ,
        echartsData: {
          accel: accData.data,
          tilt: tiltData.data
        },
        status: accData.status // 假设状态由加速度接口返回
      }
    })
    activeSensor.value = data[0]?.id || ''
    sensorCountList.value = data
    updateAccelChart(); updateTiltChart();
    nextTick(() => {
      setTimeout(() => {
        // 选择当前活动传感器以更新高亮显示
        selectSensor(activeSensor.value)
         buildTurbine() // 重新构建风机模型以更新传感器状态显示
      }, 100)
      
    })
   
  }).catch(err => {
    console.error('获取加速度和倾角数据失败:', err)
  })
  // Promise.all(arr).then(res => {
  //   console.log('传感器数据:', res)
  //   // 这里可以将 res 处理后赋值给 sensorList 或其他状态变量
  //   const data = res.map((r, i) => ({
  //     // id: curSnList[i],
  //     // ax: r.data.ax,
  //     // ay: r.data.ay,
  //     id: curSnList[i],
  //     name: curNameList[i],
  //     currentY: r.currentY,
  //     currentAccx: r.currentAccx,
  //     status: r.status
  //   }))
  //   sensorCountList.value = data
  // }).catch(err => {
  //   console.error('获取传感器数据失败:', err)
  // })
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
    currentParentName.value = towerList.value[0]?.parentName || ''
    // dropDomList.value = [towerList.value[0]?.parentName || '']
    currentTowerId.value = towerList.value[0]?.resps[0].sn || ''
    getSersorData()
  } catch (error) {
    console.error('获取塔筒列表失败:', error)
  }
}

// ─── Lifecycle ────────────────────────────────────────────────────────────────
onMounted(async () => {
  await nextTick()
  fetchTowerList()
  setTimeout(() => {
    initThree()
    initCharts()
  }, 100)
})

onUnmounted(() => {
  cancelAnimationFrame(animFrameId)
  clearInterval(dataTimer)
  renderer?.dispose()
  accelEChart?.dispose()
  tiltEChart?.dispose()
  tempEChart?.dispose()
  freqEChart?.dispose()
  window.removeEventListener('resize', onResize)
})
</script>

<style lang="scss" scoped>
.turbine-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #060f1e;
  color: #e2e8f0;
}

// ── Header ─────────────────────────────────────────────────────────────────
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 56px;
  background: rgba(10, 22, 40, 0.95);
  border-bottom: 1px solid rgba(59, 130, 246, 0.2);
  flex-shrink: 0;
  backdrop-filter: blur(10px);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.page-title {
  font-size: 16px;
  font-weight: 700;
  color: #e2e8f0;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;

  .title-icon {
    font-size: 18px;
  }
}

.turbine-selector {
  display: flex;
  align-items: center;
  gap: 10px;

  .selector-label {
    font-size: 12px;
    color: rgba(255,255,255,0.4);
    white-space: nowrap;
  }
}

.turbine-tabs {
  display: flex;
  gap: 4px;
}

.turbine-tab {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  color: rgba(255,255,255,0.5);
  cursor: pointer;
  border: 1px solid rgba(255,255,255,0.08);
  transition: all 0.2s;

  &:hover {
    color: rgba(255,255,255,0.8);
    border-color: rgba(59,130,246,0.4);
  }

  &.active {
    background: rgba(21, 101, 216, 0.25);
    border-color: rgba(59, 130, 246, 0.5);
    color: #93c5fd;
  }

  .tab-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    &.normal { background: #22c55e; box-shadow: 0 0 6px #22c55e; }
    &.warning { background: #f59e0b; box-shadow: 0 0 6px #f59e0b; }
    &.error { background: #ef4444; box-shadow: 0 0 6px #ef4444; }
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.running-status {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px;
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 20px;

  .pulse-ring {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.6);
    animation: pulse 2s infinite;
  }

  .status-text {
    font-size: 12px;
    color: #4ade80;
    font-weight: 500;
  }
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.6); }
  70% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
  100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
}

.wind-speed, .rpm-display {
  display: flex;
  align-items: baseline;
  gap: 4px;

  .ws-icon { font-size: 14px; }
  .ws-val, .rpm-val {
    font-size: 18px;
    font-weight: 700;
    color: #60a5fa;
    font-variant-numeric: tabular-nums;
  }
  .ws-unit, .rpm-unit { font-size: 11px; color: rgba(255,255,255,1); }
  .rpm-label { font-size: 12px; color: rgba(255,255,255,1); }
}

// ── Main Layout ────────────────────────────────────────────────────────────
.main-layout {
  flex: 1;
  display: flex;
  overflow: hidden;
  gap: 0;
}

// ── 3D Viewport ────────────────────────────────────────────────────────────
.viewport-panel {
  flex: 1;
  position: relative;
  overflow: hidden;
  background: #0a1628;
}

.viewport-label {
  position: absolute;
  top: 12px;
  left: 14px;
  font-size: 11px;
  color: rgba(247, 244, 244, 1);
  z-index: 10;
  letter-spacing: 0.5px;
  pointer-events: none;
}

.three-canvas {
  width: 100%;
  height: 100%;

  canvas {
    display: block;
  }
}

.controls-hint {
  position: absolute;
  bottom: 14px;
  left: 14px;
  display: flex;
  gap: 12px;
  font-size: 11px;
  // color: rgba(255,255,255,0.3);
  color: rgba(255,255,255,1);
  pointer-events: none;

  span {
    background: rgba(0,0,0,0.3);
    padding: 3px 8px;
    border-radius: 4px;
    border: 1px solid rgba(255,255,255,0.08);
  }
}

.sensor-tooltip {
  position: absolute;
  z-index: 100;
  background: rgba(8, 16, 32, 0.96);
  border: 1px solid rgba(59, 130, 246, 0.4);
  border-radius: 8px;
  padding: 10px 14px;
  min-width: 180px;
  pointer-events: none;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  backdrop-filter: blur(8px);

  .tt-header {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    color: #e2e8f0;
    margin-bottom: 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid rgba(255,255,255,0.08);

    .tt-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      &.normal { background: #22c55e; }
      &.warning { background: #f59e0b; }
      &.error { background: #ef4444; }
    }
  }

  .tt-row {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    padding: 2px 0;
    color: rgba(255,255,255,0.5);

    span:last-child {
      color: #93c5fd;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }
  }
}

// ── Data Panel ─────────────────────────────────────────────────────────────
.data-panel {
  width: 320px;
  flex-shrink: 0;
  background: rgba(8, 16, 30, 0.98);
  border-left: 1px solid rgba(59, 130, 246, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.sensor-cards {
  padding: 12px 10px 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
}

.sensor-card {
  background: rgba(15, 28, 52, 0.8);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 8px;
  padding: 10px 12px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: rgba(59, 130, 246, 0.3);
    background: rgba(21, 42, 80, 0.8);
  }

  &.active {
    border-color: rgba(59, 130, 246, 0.6);
    background: rgba(21, 101, 216, 0.12);
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.1);
  }

  &.warning {
    &.active {
      border-color: rgba(245, 158, 11, 0.5);
      box-shadow: 0 0 20px rgba(245, 158, 11, 0.1);
    }
  }

  .sc-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;

    .sc-indicator {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      flex-shrink: 0;
      &.normal { background: #22c55e; box-shadow: 0 0 6px rgba(34,197,94,0.6); }
      &.warning { background: #f59e0b; box-shadow: 0 0 6px rgba(245,158,11,0.6); }
      &.error { background: #ef4444; box-shadow: 0 0 6px rgba(239,68,68,0.6); }
    }

    .sc-name {
      font-size: 12px;
      font-weight: 600;
      color: #cbd5e1;
      flex: 1;
    }

    .sc-pos {
      font-size: 12px;
      // color: rgba(255,255,255,0.3);
      color: rgba(255,255,255,1);
    }
  }

  .sc-metrics {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 6px;
    margin-bottom: 8px;
  }

  .sc-metric {
    display: flex;
    flex-direction: column;
    gap: 1px;

    .m-label {
      font-size: 12px;
      // color: rgba(255,255,255,0.3);
      color: rgba(255,255,255,1);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .m-val {
      font-size: 13px;
      font-weight: 700;
      color: #60a5fa;
      font-variant-numeric: tabular-nums;
    }
    .m-unit {
      font-size: 9px;
      color: rgba(255, 255, 255, 1);
    }
  }

  .sc-status-bar {
    height: 3px;
    background: rgba(255,255,255,0.08);
    border-radius: 2px;
    overflow: hidden;
    margin-bottom: 4px;

    .status-fill {
      height: 100%;
      border-radius: 2px;
      transition: width 0.5s ease;
      &.normal { background: linear-gradient(90deg, #22c55e, #4ade80); }
      &.warning { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
      &.error { background: linear-gradient(90deg, #ef4444, #f87171); }
    }
  }

  .sc-status-label {
    font-size: 12px;
    // color: rgba(255,255,255,0.25);
    color: rgba(255,255,255,1);
    text-align: right;
  }
}

// ── Charts Section ─────────────────────────────────────────────────────────
.charts-section {
  flex: 1;
  overflow-y: auto;
  padding: 0 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.chart-block {
  background: rgba(15, 28, 52, 0.6);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 8px;
  padding: 8px 10px;

  .chart-label {
    font-size: 11px;
    // color: rgba(255,255,255,0.45);
    color: rgba(255,255,255,1);
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 6px;

    .cl-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #3b82f6;
      flex-shrink: 0;
      &.tilt { background: #06b6d4; }
      &.temp { background: #f59e0b; }
      &.freq { background: #8b5cf6; }
    }

    .cl-sensor {
      margin-left: auto;
      font-size: 10px;
      // color: rgba(255,255,255,0.25);
      color: rgba(255,255,255,1);
    }
  }
}

.mini-chart {
  height: 150px;
}

.half-charts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  background: transparent;
  border: none;
  padding: 0;

  .half-chart {
    background: rgba(15, 28, 52, 0.6);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 8px;
    padding: 8px 10px;
  }
}

.mini-chart-sm {
  height: 70px;
}
</style>
