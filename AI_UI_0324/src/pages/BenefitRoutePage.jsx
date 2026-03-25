import BackButton from '../components/BackButton'
import ImageDisplay from '../components/ImageDisplay'
import { images } from '../config/images'

function BenefitRoutePage() {
  return (
    <div className="min-h-screen py-20 px-8">
      <BackButton />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            效益路线及技术主轴说明
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        {/* 图二展示区域 */}
        <div className="glass-effect rounded-3xl p-8">
          <ImageDisplay
            src={images.benefitRoute}
            alt="图二：效益路线及技术主轴说明"
            className="w-full h-[500px] rounded-2xl bg-black/20"
            placeholderText="请将图片放入 public/images/fig02-benefit-route.jpg"
            placeholderIcon="📷"
          />
        </div>

        {/* 说明文字 */}
        <div className="mt-8 glass-effect rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-4 text-blue-300">技术主轴核心要素</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-100/80">
            <div className="flex items-start gap-3">
              <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></span>
              <p><strong>性能优化：</strong>持续提升PACK PCM系统的整体性能表现，实现更高效能的能量管理</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></span>
              <p><strong>安全保障：</strong>构建多层安全防护体系，确保产品全生命周期的安全可靠</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></span>
              <p><strong>成本控制：</strong>通过技术创新与工艺优化，实现成本效益最大化</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BenefitRoutePage