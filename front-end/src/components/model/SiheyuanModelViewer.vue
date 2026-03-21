<template>
  <div class="relative rounded-sm overflow-hidden" style="background:#FAF8F5; min-height:320px;">
    <!-- 加载动画 -->
    <div v-if="!modelLoaded" class="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10">
      <!-- 旋转加载圈 -->
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 border-2 border-transparent border-t-[#B08D57] border-r-[#B08D57] rounded-full animate-spin" />
        <div class="absolute inset-1 border-2 border-transparent border-b-[#A63A32] rounded-full animate-spin" style="animation-direction: reverse; animation-duration: 1.5s;" />
      </div>
      <p class="text-[#6E6255] text-sm font-mono tracking-widest">加载中...</p>
    </div>

    <!-- SVG降级平面图 -->
    <div v-if="!modelLoaded" class="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 pointer-events-none">
      <svg viewBox="0 0 300 300" class="w-56 h-56 opacity-70">
        <rect x="20" y="20" width="260" height="260" fill="none" stroke="#B08D57" stroke-width="2"/>
        <rect x="60" y="30" width="180" height="55" fill="#4A3728" stroke="#B08D57" stroke-width="1"/>
        <text x="150" y="62" text-anchor="middle" fill="#C4956A" font-size="11" font-family="serif">正房</text>
        <rect x="230" y="100" width="45" height="100" fill="#4A3728" stroke="#B08D57" stroke-width="1"/>
        <text x="252" y="155" text-anchor="middle" fill="#C4956A" font-size="10" font-family="serif">东厢</text>
        <rect x="25" y="100" width="45" height="100" fill="#4A3728" stroke="#B08D57" stroke-width="1"/>
        <text x="48" y="155" text-anchor="middle" fill="#C4956A" font-size="10" font-family="serif">西厢</text>
        <rect x="60" y="215" width="180" height="55" fill="#4A3728" stroke="#B08D57" stroke-width="1"/>
        <text x="150" y="247" text-anchor="middle" fill="#C4956A" font-size="11" font-family="serif">倒座房</text>
        <rect x="75" y="90" width="150" height="120" fill="#3A4540" stroke="#5E6B65" stroke-width="1" stroke-dasharray="4,3"/>
        <text x="150" y="155" text-anchor="middle" fill="#8FA89E" font-size="10" font-family="serif">庭院</text>
        <line x1="150" y1="20" x2="150" y2="280" stroke="#A63A32" stroke-width="1" stroke-dasharray="3,4" opacity="0.5"/>
        <rect x="195" y="265" width="30" height="15" fill="#A63A32" opacity="0.7"/>
        <text x="210" y="276" text-anchor="middle" fill="#F5F0E6" font-size="8" font-family="serif">门</text>
        <circle v-for="hp in hotspots" :key="hp.id"
          :cx="hp.svgX" :cy="hp.svgY" r="6"
          :fill="activeHotspot === hp.id ? '#A63A32' : '#B08D57'"
          opacity="0.85" class="cursor-pointer"
          @click="$emit('hotspot-click', hp.id)"
        />
      </svg>
      <p class="text-[#8FA89E] text-xs font-mono tracking-widest">四合院平面示意图</p>
      <p class="text-[#6E6255] text-[11px]">（3D模型未加载，显示平面示意）</p>
    </div>
    <div ref="mountRef" class="absolute inset-0" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const props = defineProps({
  modelPath: { type: String, default: '/models/siheyuan.glb' },
  activeHotspot: { type: String, default: '' },
})

defineEmits(['hotspot-click'])

const mountRef = ref(null)
const modelLoaded = ref(false)

const hotspots = [
  { id: 'zhengfang', svgX: 150, svgY: 57  },
  { id: 'tingyuan',  svgX: 150, svgY: 150 },
  { id: 'dongxiang', svgX: 252, svgY: 150 },
  { id: 'xixiang',   svgX: 48,  svgY: 150 },
  { id: 'daozuo',    svgX: 150, svgY: 243 },
  { id: 'damen',     svgX: 210, svgY: 272 },
]

let renderer = null
let animFrame = 0

onMounted(async () => {
  const container = mountRef.value
  if (!container) return

  try {
    const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js')
    const { OrbitControls } = await import('three/addons/controls/OrbitControls.js')

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xFAF8F5)

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    camera.position.set(0, 8, 12)

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.shadowMap.enabled = true
    renderer.setClearColor(0xFAF8F5, 1)
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.autoRotate = true
    controls.autoRotateSpeed = 2

    const ambientLight = new THREE.AmbientLight(0xfff5e6, 0.8)
    scene.add(ambientLight)

    const dirLight = new THREE.DirectionalLight(0xfff0d0, 1.2)
    dirLight.position.set(5, 10, 5)
    dirLight.castShadow = true
    scene.add(dirLight)

    const loader = new GLTFLoader()
    loader.load(
      props.modelPath,
      (gltf) => {
        scene.add(gltf.scene)
        modelLoaded.value = true

        const box = new THREE.Box3().setFromObject(gltf.scene)
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        const scale = 10 / maxDim
        gltf.scene.scale.multiplyScalar(scale)

        const center = box.getCenter(new THREE.Vector3())
        gltf.scene.position.sub(center.multiplyScalar(scale))

        console.log('✓ 3D模型加载成功')
      },
      (progress) => {
        console.log(`模型加载进度: ${Math.round((progress.loaded / progress.total) * 100)}%`)
      },
      (error) => {
        console.warn('⚠ 3D模型加载失败，使用平面示意图', error)
        modelLoaded.value = false
      }
    )

    const animate = () => {
      animFrame = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!container) return
      const width = container.clientWidth
      const height = container.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', handleResize)

    onUnmounted(() => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animFrame)
      renderer?.dispose()
    })
  } catch (err) {
    console.error('Three.js 初始化失败:', err)
    modelLoaded.value = false
  }
})

onUnmounted(() => {
  cancelAnimationFrame(animFrame)
  renderer?.dispose()
})
</script>

<style scoped>
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
