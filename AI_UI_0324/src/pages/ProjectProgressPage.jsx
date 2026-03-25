import { useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'
import {
  Zap,
  Clock,
  Shield,
  Puzzle,
  Timer
} from 'lucide-react'

export const projectsData = [
  {
    id: 'ved',
    title: '性能效益 - VED项目分布',
    icon: 'Zap',
    imageId: 3,
    description: '性能增强与能量密度优化方案',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: 'longlife',
    title: '性能效益 - 长寿命项目分布',
    icon: 'Clock',
    imageId: 4,
    description: '延长产品使用寿命的技术路径',
    color: 'from-green-400 to-teal-500'
  },
  {
    id: 'safety',
    title: '性能效益 - 安全性项目分布',
    icon: 'Shield',
    imageId: 5,
    description: '全方位安全防护电池保护板开发',
    color: 'from-red-400 to-pink-500',
  },
  {
    id: 'ged',
    title: '性能效益 - GED & 可拆卸项目分布',
    icon: 'Puzzle',
    imageId: 6,
    description: '绿色能源设计与模块化可拆卸技术',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    id: 'schedule',
    title: '时程效益 - 性能验证 & 公版设计项目分布',
    icon: 'Timer',
    imageId: 7,
    description: '标准化设计与验证流程优化',
    color: 'from-purple-400 to-violet-500',
  }
]

const iconMap = {
  Zap,
  Clock,
  Shield,
  Puzzle,
  Timer
}

function ProjectProgressPage() {
  const navigate = useNavigate()

  const handleProjectClick = (projectId) => {
    navigate(`/project/${projectId}`)
  }

  return (
    <div className="min-h-screen py-20 px-8">
      <BackButton />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            主轴方向项目进度
          </h1>
          <p className="text-blue-200/70 text-lg">五大核心项目分布与进展追踪</p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, index) => {
            const IconComponent = iconMap[project.icon]
            return (
              <div
                key={project.id}
                onClick={() => handleProjectClick(project.id)}
                className="feature-card glass-effect rounded-2xl p-6 cursor-pointer group hover:bg-white/10 transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <IconComponent size={32} className="text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-blue-200/70 mb-4">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">图{project.imageId}</span>
                  <span className="text-blue-400 text-sm font-medium group-hover:translate-x-2 transition-transform">查看详情 →</span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center text-blue-200/50 text-sm">
          点击任意项目卡片查看详细分布图
        </div>
      </div>
    </div>
  )
}

export default ProjectProgressPage