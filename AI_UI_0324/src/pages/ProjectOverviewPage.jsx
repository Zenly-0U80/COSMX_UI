import BackButton from '../components/BackButton'
import ImageDisplay from '../components/ImageDisplay'
import { images } from '../config/images'
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp
} from 'lucide-react'

function ProjectOverviewPage() {
  const stats = [
    { label: '进行中项目', value: '12', icon: Clock, color: 'text-blue-400' },
    { label: '已完成项目', value: '8', icon: CheckCircle2, color: 'text-green-400' },
    { label: '暂定/待定项目', value: '24', icon: AlertCircle, color: 'text-yellow-400' },
    { label: '整体进度', value: '68%', icon: TrendingUp, color: 'text-purple-800' }
  ]

  return (
    <div className="min-h-screen py-20 px-8">
      <BackButton />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            项目状态概览
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-400 mx-auto rounded-full"></div>
        </div>

        {/* 图13展示区域 */}
        <div className="glass-effect rounded-3xl p-8 mb-8">
          <ImageDisplay
            src={images.overview}
            alt="图13: 项目状态概览总图"
            className="w-full h-[500px] rounded-2xl bg-black/20"
            placeholderText="请将图片放入 public/images/fig13-overview.jpg"
            placeholderIcon="📷"
          />
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const IconComponent = stat.icon
            return (
              <div key={stat.label} className="glass-effect rounded-2xl p-6 text-center">
                <IconComponent className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-blue-200/70">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ProjectOverviewPage