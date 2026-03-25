import { Link } from 'react-router-dom'
import {
  Lightbulb,
  GitBranch,
  LayoutDashboard,
} from 'lucide-react'

function HomePage() {
  const features = [
    {
      id: 'benefit-route',
      title: '效益路线及技术主轴说明',
      icon: Lightbulb,
      description: '核心技术路线与效益分析',
      color: 'from-blue-400 to-cyan-400',
    },
    {
      id: 'project-progress',
      title: '主轴方向项目进度',
      icon: GitBranch,
      description: '项目分布与进展追踪',
      color: 'from-purple-400 to-pink-400',
    },
    {
      id: 'project-overview',
      title: '项目状态概览',
      icon: LayoutDashboard,
      description: '全局项目状态概览',
      color: 'from-orange-400 to-red-400',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-16 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* 主标题区域 */}
      <div className="text-center mb-16 relative z-10 animate-float">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-glow bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent">
          3C PACK 前沿技术研发部
        </h1>
        <p className="text-2xl md:text-4xl font-light tracking-widest text-blue-200">
          让想法变成现实!
        </p>
        <div className="mt-8 flex justify-center">
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full"></div>
        </div>
      </div>

      {/* 特性图标行 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full relative z-10">
        {features.map((feature, index) => {
          const IconComponent = feature.icon
          return (
            <Link
              key={feature.id}
              to={`/${feature.id}`}
              className="feature-card glass-effect rounded-2xl p-8 text-center cursor-pointer group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <IconComponent size={40} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-blue-200/80">
                {feature.description}
              </p>
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-blue-400 text-sm font-medium">点击进入 →</span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* 底部装饰 */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-blue-300/50 text-sm">
        COSMX 3C - PACK © 2026 前沿技术研发部
      </div>
    </div>
  )
}

export default HomePage