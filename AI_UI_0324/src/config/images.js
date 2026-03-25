// 图片路径配置
// 所有图片放在 public/images/ 目录下
// 例如: public/images/fig03-ved.jpg 对应路径 '/images/fig03-ved.jpg'

export const images = {
  // 主页
  hero: {
    background: '/images/hero-bg.jpg', // 可选：主页背景图
  },

  // 图2：效益路线及技术主轴说明
  benefitRoute: '/images/fig02-benefit-route.jpg',

  // 图3-7：项目分布图
  projects: {
    ved: '/images/fig03-ved.jpg',        // VED项目分布
    longlife: '/images/fig04-longlife.jpg', // 长寿命项目分布
    safety: '/images/fig05-safety.jpg',   // 安全性项目分布
    ged: '/images/fig06-ged.jpg',        // GED & 可拆卸项目分布
    schedule: '/images/fig07-schedule.jpg', // 性能验证 & 公版设计项目分布
  },

  // 图8-12：甘特图
  gantt: {
    ved: '/images/fig08-gantt-ved.jpg',        // VED甘特图
    longlife: '/images/fig09-gantt-longlife.jpg', // 长寿命甘特图
    safety: '/images/fig10-gantt-safety.jpg',   // 安全性甘特图
    ged: '/images/fig11-gantt-ged.jpg',        // GED甘特图
    schedule: '/images/fig12-gantt-schedule.jpg', // 时效益甘特图
  },

  // 图13：项目状态概览
  overview: '/images/fig13-overview.jpg',
}

// 项目ID与图片的映射关系
export const projectImageMap = {
  'ved': {
    distribution: images.projects.ved,
    gantt: images.gantt.ved,
  },
  'longlife': {
    distribution: images.projects.longlife,
    gantt: images.gantt.longlife,
  },
  'safety': {
    distribution: images.projects.safety,
    gantt: images.gantt.safety,
  },
  'ged': {
    distribution: images.projects.ged,
    gantt: images.gantt.ged,
  },
  'schedule': {
    distribution: images.projects.schedule,
    gantt: images.gantt.schedule,
  },
}

// 甘特图ID映射
export const ganttImageMap = {
  8: images.gantt.ved,
  9: images.gantt.longlife,
  10: images.gantt.safety,
  11: images.gantt.ged,
  12: images.gantt.schedule,
}