<template>
  <div class="db-panel">
    <div class="db-panel__header">
      <span class="db-panel__icon">◈</span>
      <h3 class="db-panel__title">文化关键词权重</h3>
      <span class="db-panel__subtitle">CULTURAL KEYWORDS</span>
    </div>
    <div class="db-panel__body">
      <div class="wordcloud-container">
        <div
          v-for="(kw, i) in keywordsWithLayout"
          :key="kw.name"
          class="wordcloud-item"
          :style="{
            left: kw.x + '%',
            top: kw.y + '%',
            fontSize: kw.size + 'px',
            color: kw.color,
            opacity: kw.opacity,
          }"
          :title="`权重: ${kw.value}`"
        >
          {{ kw.name }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const keywords = [
  { name: '中轴对称', value: 96 },
  { name: '礼序递进', value: 91 },
  { name: '围合庭院', value: 93 },
  { name: '内外有别', value: 88 },
  { name: '采光通风', value: 85 },
  { name: '东方美学', value: 92 },
  { name: '家族秩序', value: 90 },
  { name: '空间智慧', value: 87 },
  { name: '坐北朝南', value: 89 },
  { name: '天人合一', value: 86 },
  { name: '留白克制', value: 84 },
  { name: '秩序感', value: 82 },
  { name: '对称性', value: 88 },
  { name: '层次感', value: 80 },
  { name: '含蓄性', value: 78 },
  { name: '私密性', value: 81 },
]

const colors = ['#A63A32', '#B08D57', '#8B6B4A', '#5E6B65', '#7A4F3A', '#9B8B6E', '#4A5E58', '#C4956A']

// 生成随机词云布局
const generateWordCloudLayout = () => {
  const data = []
  const usedPositions = []
  
  // 简单的碰撞检测
  const canPlace = (x, y, size, positions) => {
    const minDist = (size / 20) + 3
    return !positions.some(pos => {
      const dx = pos.x - x
      const dy = pos.y - y
      return Math.sqrt(dx * dx + dy * dy) < minDist
    })
  }
  
  keywords.forEach((kw, i) => {
    // 根据权重计算大小（14-28px）
    const size = 14 + (kw.value / 100) * 14
    const opacity = 0.7 + (kw.value / 100) * 0.3
    
    let x, y, attempts = 0
    
    // 尝试找到合适的位置
    do {
      x = Math.random() * 90 + 5
      y = Math.random() * 85 + 8
      attempts++
    } while (attempts < 50 && !canPlace(x, y, size, usedPositions))
    
    usedPositions.push({ x, y })
    
    data.push({
      name: kw.name,
      value: kw.value,
      x: x,
      y: y,
      size: size,
      color: colors[i % colors.length],
      opacity: opacity,
    })
  })
  
  return data
}

const keywordsWithLayout = computed(() => generateWordCloudLayout())
</script>

<style scoped>
.db-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(160deg, rgba(13,17,23,0.9) 0%, rgba(20,26,32,0.85) 100%);
  border: 1px solid rgba(176,141,87,0.2);
  border-top: 2px solid rgba(176,141,87,0.6);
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
  color: #B08D57;
  font-size: 14px;
  line-height: 1;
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
  letter-spacing: 0.2em;
  color: rgba(176,141,87,0.4);
  margin-left: auto;
  font-family: 'Courier New', monospace;
}

.db-panel__body {
  flex: 1;
  min-height: 0;
  position: relative;
}

.wordcloud-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.wordcloud-item {
  position: absolute;
  transform: translate(-50%, -50%);
  font-family: 'ZCOOL XiaoWei', 'Noto Serif SC', serif;
  font-weight: 500;
  letter-spacing: 0.05em;
  white-space: nowrap;
  cursor: pointer;
  transition: all 280ms cubic-bezier(0.34, 1.56, 0.64, 1);
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
}

.wordcloud-item:hover {
  transform: translate(-50%, -50%) scale(1.25);
  text-shadow: 0 4px 16px rgba(0, 0, 0, 0.7);
  filter: brightness(1.2);
}
</style>
