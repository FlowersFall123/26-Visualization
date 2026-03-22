<template>
  <div class="db-screen">
    <DashboardHeader />

    <div class="db-grid">
      <!-- KPI row -->
      <div class="db-grid__kpi-row">
        <div v-for="kpi in kpiCards" :key="kpi.label" class="db-kpi">
          <div class="db-kpi__top">
            <span class="db-kpi__icon" :style="{ color: kpi.color }">{{ kpi.icon }}</span>
            <span class="db-kpi__value" :style="{ color: kpi.color }">{{ kpi.value }}</span>
          </div>
          <div class="db-kpi__label">{{ kpi.label }}</div>
          <div class="db-kpi__desc">{{ kpi.desc }}</div>
          <div class="db-kpi__bar">
            <div class="db-kpi__bar-fill" :style="{ width: kpi.pct + '%', background: kpi.color }" />
          </div>
        </div>
      </div>

      <!-- Row 2: Radar | 3D Model | Bar -->
      <div class="db-grid__row2">
        <div class="db-grid__cell"><DashboardRadarChart /></div>
        <div class="db-grid__cell db-grid__cell--center"><DashboardModel3D /></div>
        <div class="db-grid__cell"><DashboardBarChart /></div>
      </div>

      <!-- Row 3: Season | Funnel | Keywords -->
      <div class="db-grid__row3">
        <div class="db-grid__cell"><DashboardSeasonChart /></div>
        <div class="db-grid__cell"><DashboardFunnelChart /></div>
        <div class="db-grid__cell"><DashboardKeywords /></div>
      </div>
    </div>

    <footer class="db-footer">
      <span class="db-footer__text">四合院建筑成就可视化大屏</span>
      <span class="db-footer__sep">◆</span>
      <span class="db-footer__text">SIHEYUAN ARCHITECTURE ACHIEVEMENT DASHBOARD</span>
      <span class="db-footer__sep">◆</span>
      <span class="db-footer__text">传统·礼序·围合·智慧</span>
      <span class="db-footer__sep">◆</span>
    </footer>
  </div>
</template>

<script setup>
import DashboardHeader from './DashboardHeader.vue'
import DashboardRadarChart from './DashboardRadarChart.vue'
import DashboardBarChart from './DashboardBarChart.vue'
import DashboardSeasonChart from './DashboardSeasonChart.vue'
import DashboardFunnelChart from './DashboardFunnelChart.vue'
import DashboardModel3D from './DashboardModel3D.vue'
import DashboardKeywords from './DashboardKeywords.vue'

const kpiCards = [
  { label: '空间组织', value: '9/10',  desc: '中轴对称·主次分明·围合有序', icon: '⊙', color: '#A63A32', pct: 90  },
  { label: '礼序表达', value: '10/10', desc: '尊卑递进·等级明确·秩序完美', icon: '◆', color: '#B08D57', pct: 100 },
  { label: '居住舒适', value: '8/10',  desc: '四时宜居·冬暖夏凉·生态适居', icon: '◎', color: '#8B6B4A', pct: 80  },
  { label: '私密安全', value: '9/10',  desc: '内外有别·围合封闭·层层递进', icon: '◈', color: '#5E6B65', pct: 90  },
  { label: '审美营造', value: '9/10',  desc: '留白克制·东方意蕴·文化象征', icon: '◇', color: '#7A4F3A', pct: 90  },
  { label: '文化象征', value: '10/10', desc: '家族秩序·儒家伦理·历史积淀', icon: '◉', color: '#9B8B6E', pct: 100 },
]
</script>

<style scoped>
.db-screen {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #080D12;
  background-image:
    radial-gradient(ellipse at 20% 50%, rgba(166,58,50,0.06) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 20%, rgba(176,141,87,0.06) 0%, transparent 50%),
    radial-gradient(ellipse at 60% 80%, rgba(94,107,101,0.05) 0%, transparent 45%);
  overflow: hidden;
  font-family: 'Noto Serif SC', serif;
}

/* Grid takes remaining height */
.db-grid {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px 10px;
  overflow: hidden;
}

/* KPI row */
.db-grid__kpi-row {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 6px;
  flex-shrink: 0;
}
.db-kpi {
  background: linear-gradient(135deg, rgba(13,17,23,0.9) 0%, rgba(20,26,32,0.8) 100%);
  border: 1px solid rgba(176,141,87,0.18);
  padding: 8px 10px 6px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  position: relative;
  overflow: hidden;
}
.db-kpi::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: currentColor;
  opacity: 0.5;
}
.db-kpi__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.db-kpi__icon {
  font-size: 14px;
  line-height: 1;
}
.db-kpi__value {
  font-size: 18px;
  font-family: 'Courier New', monospace;
  font-weight: 700;
  line-height: 1;
  text-shadow: 0 0 10px currentColor;
}
.db-kpi__label {
  font-size: 11px;
  color: #E8D5A3;
  font-family: 'ZCOOL XiaoWei', serif;
  letter-spacing: 0.12em;
}
.db-kpi__desc {
  font-size: 9px;
  color: rgba(176,141,87,0.45);
  letter-spacing: 0.06em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.db-kpi__bar {
  height: 2px;
  background: rgba(176,141,87,0.12);
  border-radius: 1px;
  margin-top: 4px;
}
.db-kpi__bar-fill {
  height: 100%;
  border-radius: 1px;
  transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Row 2 */
.db-grid__row2 {
  display: grid;
  grid-template-columns: 1fr 1.3fr 1fr;
  gap: 6px;
  flex: 1.2;
  min-height: 0;
}

/* Row 3 */
.db-grid__row3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  flex: 1;
  min-height: 0;
}

.db-grid__cell {
  min-height: 0;
  min-width: 0;
}
.db-grid__cell--center {
  /* slightly taller for 3D model prominence */
}

/* Footer */
.db-footer {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 5px 20px;
  border-top: 1px solid rgba(176,141,87,0.15);
  background: rgba(8,13,18,0.8);
}
.db-footer__text {
  font-size: 10px;
  color: rgba(176,141,87,0.4);
  letter-spacing: 0.18em;
  font-family: 'Noto Serif SC', serif;
}
.db-footer__sep {
  color: rgba(166,58,50,0.4);
  font-size: 8px;
}
</style>
