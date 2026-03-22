<template>
  <div class="db-panel">
    <div class="db-panel__header">
      <span class="db-panel__icon">⊙</span>
      <h3 class="db-panel__title">四合院 · 三维模型</h3>
      <span class="db-panel__subtitle">3D MODEL · DRAG TO ROTATE</span>
    </div>
    <div class="db-panel__body">
      <!-- Loading -->
      <div v-if="loading" class="db-model__loading">
        <div class="db-model__spinner">
          <div class="db-model__ring db-model__ring--outer" />
          <div class="db-model__ring db-model__ring--inner" />
        </div>
        <p class="db-model__loading-text">载入三维模型中...</p>
      </div>

      <!-- Fallback plan when model fails -->
      <div v-if="!modelReady" class="db-model__fallback" :class="{ 'db-model__fallback--visible': !loading }">
        <svg viewBox="0 0 280 260" class="db-model__svg">
          <rect x="10" y="10" width="260" height="240" fill="none" stroke="rgba(176,141,87,0.4)" stroke-width="1.5"/>
          <rect x="50" y="18" width="180" height="52" fill="rgba(166,58,50,0.25)" stroke="#A63A32" stroke-width="1"/>
          <text x="140" y="48" text-anchor="middle" fill="#E8D5A3" font-size="11" font-family="serif" letter-spacing="2">正 房</text>
          <rect x="218" y="90" width="42" height="92" fill="rgba(176,141,87,0.2)" stroke="#B08D57" stroke-width="1"/>
          <text x="239" y="140" text-anchor="middle" fill="#E8D5A3" font-size="10" font-family="serif">东厢房</text>
          <rect x="20" y="90" width="42" height="92" fill="rgba(176,141,87,0.2)" stroke="#B08D57" stroke-width="1"/>
          <text x="41" y="140" text-anchor="middle" fill="#E8D5A3" font-size="10" font-family="serif">西厢房</text>
          <rect x="50" y="192" width="180" height="50" fill="rgba(94,107,101,0.2)" stroke="#5E6B65" stroke-width="1"/>
          <text x="140" y="221" text-anchor="middle" fill="#E8D5A3" font-size="11" font-family="serif" letter-spacing="2">倒座房</text>
          <rect x="68" y="76" width="144" height="110" fill="rgba(94,107,101,0.08)" stroke="rgba(94,107,101,0.35)" stroke-width="1" stroke-dasharray="4,3"/>
          <text x="140" y="136" text-anchor="middle" fill="rgba(176,141,87,0.6)" font-size="11" font-family="serif" letter-spacing="2">中心庭院</text>
          <line x1="140" y1="10" x2="140" y2="250" stroke="rgba(166,58,50,0.3)" stroke-width="1" stroke-dasharray="3,4"/>
          <rect x="122" y="182" width="36" height="12" fill="rgba(166,58,50,0.5)" stroke="#A63A32" stroke-width="1"/>
          <text x="140" y="192" text-anchor="middle" fill="#F5F0E6" font-size="8" font-family="serif">垂花门</text>
          <rect x="185" y="237" width="30" height="13" fill="rgba(166,58,50,0.6)" stroke="#A63A32" stroke-width="1"/>
          <text x="200" y="248" text-anchor="middle" fill="#F5F0E6" font-size="8" font-family="serif">大门</text>
        </svg>
        <p class="db-model__plan-label">四合院平面示意图</p>
      </div>

      <!-- Three.js mount -->
      <div ref="mountRef" class="db-model__canvas" />
    </div>
    <div class="db-panel__info">
      <span v-for="tag in tags" :key="tag" class="db-panel__tag">{{ tag }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const mountRef = ref(null)
const loading = ref(true)
const modelReady = ref(false)
const tags = ['围合结构', '坐北朝南', '中轴对称', '四方围合']

let renderer = null
let animId = 0
let scene = null
let controls = null
const cleanupFns = []

function disposeScene() {
  if (scene) {
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach(m => {
          Object.values(m).forEach(v => {
            if (v instanceof THREE.Texture) v.dispose()
          })
          m.dispose()
        })
      }
    })
  }
  if (renderer) {
    renderer.renderLists.dispose()
    renderer.dispose()
    renderer.domElement?.parentNode?.removeChild(renderer.domElement)
    renderer = null
  }
  controls?.dispose()
  controls = null
  scene = null
}

onMounted(async () => {
  const container = mountRef.value
  if (!container) return

  // 5 second timeout fallback — prevents infinite loading state
  const fallbackTimer = setTimeout(() => { loading.value = false }, 5000)
  cleanupFns.push(() => clearTimeout(fallbackTimer))

  try {
    const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js')
    const { OrbitControls } = await import('three/addons/controls/OrbitControls.js')

    scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0D1117)

    const w = container.clientWidth || 300
    const h = container.clientHeight || 260
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 200)
    camera.position.set(0, 9, 14)

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(w, h)
    // Cap pixel ratio at 1.5 to avoid GPU overload on high-DPI screens
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.shadowMap.enabled = false   // disable shadows — major perf gain
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    container.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xfff0d0, 0.7))
    const sun = new THREE.DirectionalLight(0xffe8b0, 1.2)
    sun.position.set(8, 14, 8)
    scene.add(sun)
    const fill = new THREE.DirectionalLight(0xb0c8d0, 0.35)
    fill.position.set(-6, 4, -6)
    scene.add(fill)

    controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.autoRotate = true
    controls.autoRotateSpeed = 1.0
    controls.minDistance = 4
    controls.maxDistance = 28
    controls.maxPolarAngle = Math.PI / 2.1
    // Disable pan — reduces accidental expensive redraws
    controls.enablePan = false

    const loader = new GLTFLoader()
    loader.load(
      '/models/siheyuan.glb',
      (gltf) => {
        clearTimeout(fallbackTimer)
        const model = gltf.scene
        const box = new THREE.Box3().setFromObject(model)
        const size = box.getSize(new THREE.Vector3())
        const scale = 10 / Math.max(size.x, size.y, size.z)
        model.scale.multiplyScalar(scale)
        const center = box.getCenter(new THREE.Vector3())
        model.position.sub(center.multiplyScalar(scale))
        scene.add(model)
        modelReady.value = true
        loading.value = false
      },
      undefined,
      () => { loading.value = false }
    )

    // Use ResizeObserver instead of window resize — more accurate, no global listener leak
    const ro = new ResizeObserver(() => {
      if (!container || !renderer) return
      const cw = container.clientWidth
      const ch = container.clientHeight
      if (cw < 1 || ch < 1) return
      camera.aspect = cw / ch
      camera.updateProjectionMatrix()
      renderer.setSize(cw, ch)
    })
    ro.observe(container)
    cleanupFns.push(() => ro.disconnect())

    // Render loop — stop when document hidden to save GPU
    let frameSkip = 0
    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (document.hidden) return
      // Throttle to ~30fps when autoRotating (not interacting)
      frameSkip++
      if (frameSkip % 2 !== 0 && !controls.autoRotate) return
      frameSkip = 0
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

  } catch (e) {
    loading.value = false
    console.warn('3D init failed', e)
  }
})

onUnmounted(() => {
  cancelAnimationFrame(animId)
  cleanupFns.forEach(fn => fn())
  disposeScene()
})
</script>

<style scoped>
.db-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(160deg, #0D1117 0%, #111820 100%);
  border: 1px solid rgba(176,141,87,0.2);
  border-top: 2px solid rgba(166,58,50,0.5);
  padding: 10px 12px 8px;
  gap: 6px;
  position: relative;
  overflow: hidden;
}
.db-panel__header {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(176,141,87,0.12);
  padding-bottom: 6px;
}
.db-panel__icon {
  color: #A63A32;
  font-size: 14px;
}
.db-panel__title {
  font-size: 13px;
  font-family: 'ZCOOL XiaoWei', 'Noto Serif SC', serif;
  color: #E8D5A3;
  letter-spacing: 0.12em;
  margin: 0;
}
.db-panel__subtitle {
  font-size: 9px;
  letter-spacing: 0.18em;
  color: rgba(176,141,87,0.4);
  margin-left: auto;
  font-family: 'Courier New', monospace;
}
.db-panel__body {
  flex: 1;
  min-height: 0;
  position: relative;
}
.db-panel__info {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  flex-shrink: 0;
  padding-top: 4px;
  border-top: 1px solid rgba(176,141,87,0.1);
}
.db-panel__tag {
  font-size: 9px;
  color: rgba(176,141,87,0.55);
  border: 1px solid rgba(176,141,87,0.2);
  padding: 1px 6px;
  font-family: 'Noto Serif SC', serif;
  letter-spacing: 0.1em;
}
.db-model__loading {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  z-index: 2;
  background: rgba(13,17,23,0.85);
}
.db-model__spinner {
  position: relative;
  width: 40px;
  height: 40px;
}
.db-model__ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid transparent;
  animation: spin 1.2s linear infinite;
}
.db-model__ring--outer {
  inset: 0;
  border-top-color: #B08D57;
  border-right-color: #B08D57;
}
.db-model__ring--inner {
  inset: 6px;
  border-bottom-color: #A63A32;
  animation-direction: reverse;
  animation-duration: 1.8s;
}
.db-model__loading-text {
  font-size: 11px;
  color: rgba(176,141,87,0.6);
  font-family: 'Noto Serif SC', serif;
  letter-spacing: 0.15em;
}
.db-model__fallback {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}
.db-model__fallback--visible {
  opacity: 1;
}
.db-model__svg {
  width: 80%;
  max-width: 260px;
  height: auto;
}
.db-model__plan-label {
  font-size: 10px;
  color: rgba(176,141,87,0.4);
  font-family: 'Noto Serif SC', serif;
  letter-spacing: 0.2em;
}
.db-model__canvas {
  position: absolute;
  inset: 0;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
