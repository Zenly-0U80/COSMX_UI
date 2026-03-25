import { useParams, useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'
import ImageDisplay from '../components/ImageDisplay'
import { BarChart3 } from 'lucide-react'
import { projectsData } from './ProjectProgressPage'
import { projectImageMap } from '../config/images'

function ProjectDetailPage() {
  const { projectId } = useParams()
  const navigate = useNavigate()

  const project = projectsData.find(p => p.id === projectId) || projectsData[0]
  const projectImages = projectImageMap[projectId] || projectImageMap.ved

  const handleGanttClick = () => {
    const ganttMap = {
      ved: 8,
      longlife: 9,
      safety: 10,
      ged: 11,
      schedule: 12
    }
    const ganttId = ganttMap[projectId] || 8
    navigate(`/gantt/${ganttId}`, { 
      state: { projectName: project.title } 
    })
  }

  return (
    <div className="min-h-screen py-20 px-8">
      <BackButton />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            {project.title}
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        <div className="glass-effect rounded-3xl p-8 mb-8">
          <ImageDisplay
            src={projectImages.distribution}
            alt={project.title}
            className="w-full h-[500px] rounded-2xl bg-black/20"
            placeholderText="请放置项目图片"
          />
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleGanttClick}
            className="feature-card glass-effect rounded-2xl px-8 py-6 flex items-center gap-4 group hover:bg-blue-500/20 transition-all cursor-pointer"
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
              <BarChart3 size={28} className="text-white" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-bold text-white">
                路线项目进度甘特图
              </h3>
              <p className="text-sm text-blue-200/70">点击查看详细进度</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetailPage