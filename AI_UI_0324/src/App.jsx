import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BenefitRoutePage from './pages/BenefitRoutePage'
import ProjectProgressPage from './pages/ProjectProgressPage'
import ProjectOverviewPage from './pages/ProjectOverviewPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import GanttChartPage from './pages/GanttChartPage'

function App() {
  return (
    <div className="min-h-screen gradient-bg">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/benefit-route" element={<BenefitRoutePage />} />
        <Route path="/project-progress" element={<ProjectProgressPage />} />
        <Route path="/project-overview" element={<ProjectOverviewPage />} />
        <Route path="/project/:projectId" element={<ProjectDetailPage />} />
        <Route path="/gantt/:ganttId" element={<GanttChartPage />} />
      </Routes>
    </div>
  )
}

export default App