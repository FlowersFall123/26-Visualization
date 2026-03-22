<template>
  <header class="db-header">
    <!-- 顶部装饰线 -->
    <div class="db-header__top-bar">
      <span class="db-header__top-line" />
      <span class="db-header__badge">北京·四合院建筑成就可视化大屏</span>
      <span class="db-header__top-line" />
    </div>

    <div class="db-header__main">
      <!-- 左侧时间 -->
      <div class="db-header__side">
        <div class="db-header__datetime">
          <span class="db-header__time">{{ timeStr }}</span>
          <span class="db-header__date">{{ dateStr }}</span>
        </div>
        <div class="db-header__tag">SIHEYUAN · 四合院</div>
      </div>

      <!-- 中央标题 -->
      <div class="db-header__center">
        <div class="db-header__title-wrap">
          <div class="db-header__corner db-header__corner--tl" />
          <div class="db-header__corner db-header__corner--tr" />
          <h1 class="db-header__title">四合院建筑成就大屏</h1>
          <p class="db-header__subtitle">传统·礼序·围合·智慧 — 中国建筑文明的空间结晶</p>
          <div class="db-header__corner db-header__corner--bl" />
          <div class="db-header__corner db-header__corner--br" />
        </div>
      </div>

      <!-- 右侧指标 -->
      <div class="db-header__side db-header__side--right">
        <div class="db-header__kpis">
          <div v-for="kpi in kpis" :key="kpi.label" class="db-header__kpi">
            <span class="db-header__kpi-val" :style="{ color: kpi.color }">{{ kpi.value }}</span>
            <span class="db-header__kpi-label">{{ kpi.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部装饰 -->
    <div class="db-header__deco-bar">
      <div class="db-header__deco-seg" v-for="i in 12" :key="i" />
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const kpis = [
  { label: '空间组织', value: '9/10', color: '#A63A32' },
  { label: '礼序表达', value: '10/10', color: '#B08D57' },
  { label: '环境适应', value: '8/10', color: '#8B6B4A' },
  { label: '审美营造', value: '9/10', color: '#5E6B65' },
]

const timeStr = ref('')
const dateStr = ref('')

function updateTime() {
  const now = new Date()
  timeStr.value = now.toLocaleTimeString('zh-CN', { hour12: false })
  dateStr.value = now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })
}

let timer = null
onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.db-header {
  width: 100%;
  background: linear-gradient(180deg, #0D1117 0%, #141A20 60%, #1A2028 100%);
  border-bottom: 1px solid rgba(176, 141, 87, 0.3);
  padding: 0 0 6px;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
}

.db-header__top-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 24px;
}
.db-header__top-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(176,141,87,0.5), transparent);
}
.db-header__badge {
  font-size: 10px;
  letter-spacing: 0.25em;
  color: rgba(176, 141, 87, 0.7);
  font-family: 'Noto Serif SC', serif;
  white-space: nowrap;
}

.db-header__main {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 4px 28px 8px;
  gap: 16px;
}

.db-header__side {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.db-header__side--right {
  align-items: flex-end;
}

.db-header__datetime {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.db-header__time {
  font-size: 26px;
  font-family: 'Courier New', monospace;
  color: #B08D57;
  letter-spacing: 0.12em;
  line-height: 1;
  text-shadow: 0 0 12px rgba(176,141,87,0.4);
}
.db-header__date {
  font-size: 11px;
  color: rgba(176,141,87,0.6);
  letter-spacing: 0.1em;
  font-family: 'Noto Serif SC', serif;
}
.db-header__tag {
  font-size: 10px;
  letter-spacing: 0.3em;
  color: rgba(166,58,50,0.7);
  border: 1px solid rgba(166,58,50,0.3);
  padding: 2px 8px;
  width: fit-content;
}

.db-header__center {
  display: flex;
  justify-content: center;
}
.db-header__title-wrap {
  position: relative;
  text-align: center;
  padding: 10px 32px 8px;
}
.db-header__corner {
  position: absolute;
  width: 12px;
  height: 12px;
  border-color: #B08D57;
  border-style: solid;
  opacity: 0.7;
}
.db-header__corner--tl { top: 0; left: 0; border-width: 1px 0 0 1px; }
.db-header__corner--tr { top: 0; right: 0; border-width: 1px 1px 0 0; }
.db-header__corner--bl { bottom: 0; left: 0; border-width: 0 0 1px 1px; }
.db-header__corner--br { bottom: 0; right: 0; border-width: 0 1px 1px 0; }

.db-header__title {
  font-size: 28px;
  font-family: 'ZCOOL XiaoWei', 'Noto Serif SC', serif;
  color: #E8D5A3;
  letter-spacing: 0.2em;
  line-height: 1.2;
  margin: 0;
  text-shadow: 0 0 30px rgba(176,141,87,0.25), 0 2px 4px rgba(0,0,0,0.4);
  background: linear-gradient(180deg, #F0E0B0 0%, #B08D57 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.db-header__subtitle {
  font-size: 11px;
  color: rgba(176,141,87,0.55);
  letter-spacing: 0.18em;
  margin: 4px 0 0;
  font-family: 'Noto Serif SC', serif;
}

.db-header__kpis {
  display: flex;
  gap: 20px;
}
.db-header__kpi {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.db-header__kpi-val {
  font-size: 18px;
  font-family: 'Courier New', monospace;
  font-weight: 700;
  line-height: 1;
  text-shadow: 0 0 10px currentColor;
}
.db-header__kpi-label {
  font-size: 10px;
  color: rgba(176,141,87,0.55);
  letter-spacing: 0.12em;
  font-family: 'Noto Serif SC', serif;
}

.db-header__deco-bar {
  display: flex;
  height: 3px;
  overflow: hidden;
  margin: 6px 0 0;
}
.db-header__deco-seg {
  flex: 1;
  height: 100%;
  background: linear-gradient(90deg, #A63A32, #B08D57);
  opacity: 0.6;
  margin: 0 1px;
  border-radius: 1px;
}
.db-header__deco-seg:nth-child(even) { opacity: 0.3; }
.db-header__deco-seg:nth-child(3n)   { background: linear-gradient(90deg, #B08D57, #5E6B65); opacity: 0.5; }
</style>
