export interface NavItem {
  id: string
  label: string
  shortLabel: string
  path: string
  icon: string
  description: string
  color: string
}

export const navItems: NavItem[] = [
  {
    id: 'home',
    label: '总览',
    shortLabel: '总览',
    path: '/',
    icon: 'Home',
    description: '项目总览与核心成就',
    color: '#A63A32',
  },
  {
    id: 'architecture',
    label: '建筑构成',
    shortLabel: '构成',
    path: '/architecture',
    icon: 'Building2',
    description: '围合结构与空间单元',
    color: '#B08D57',
  },
  {
    id: 'spatial',
    label: '空间秩序',
    shortLabel: '秩序',
    path: '/spatial',
    icon: 'LayoutGrid',
    description: '礼序逻辑与主次关系',
    color: '#8B6B4A',
  },
  {
    id: 'climate',
    label: '环境智慧',
    shortLabel: '环境',
    path: '/climate',
    icon: 'Leaf',
    description: '气候适应与居住智慧',
    color: '#5E6B65',
  },
  {
    id: 'family',
    label: '生活与家族',
    shortLabel: '家族',
    path: '/family',
    icon: 'Users',
    description: '家族结构与院落生活',
    color: '#6E6255',
  },
  {
    id: 'aesthetics',
    label: '审美与文化',
    shortLabel: '审美',
    path: '/aesthetics',
    icon: 'Brush',
    description: '东方美学与文化意涵',
    color: '#A63A32',
  },
  {
    id: 'summary',
    label: '综合总结',
    shortLabel: '总结',
    path: '/summary',
    icon: 'Award',
    description: '四大成就综合评估',
    color: '#B08D57',
  },
]
