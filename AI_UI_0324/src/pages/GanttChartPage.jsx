import { useParams, useLocation } from 'react-router-dom'
import BackButton from '../components/BackButton'
import ImageDisplay from '../components/ImageDisplay'
import { ganttImageMap } from '../config/images'

function GanttChartPage() {
  const { ganttId } = useParams()
  const location = useLocation()
  const { projectName } = location.state || {}

  const ganttDescriptions = {
    8: 'VED项目进度规划与里程碑节点',
    9: '长寿命项目开发时程与阶段目标',
    10: '安全性项目验证计划与排程',
    11: 'GED & 可拆卸项目实施路线图',
    12: '性能验证 & 公版设计项目时间轴'
  }

  const currentDescription = ganttDescriptions[ganttId] || '项目进度甘特图'
  const ganttImage = ganttImageMap[ganttId] || ganttImageMap[8]

  return (
    <div className="min-h-screen py-20 px-8">
      <BackButton />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            路线项目进度甘特图
          </h1>
          <p className="text-blue-200/70 text-lg">{projectName || ''}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="glass-effect rounded-3xl p-8">
          <ImageDisplay
            src={ganttImage}
            alt={`图${ganttId}：${currentDescription}`}
            className="w-full h-[600px] rounded-2xl bg-black/20"
            placeholderText={`请将图片放入 public/images/fig${ganttId}-gantt-xxx.jpg`}
            placeholderIcon="📷"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          
        </div>
      </div>
    </div>
  )
}

export default GanttChartPage