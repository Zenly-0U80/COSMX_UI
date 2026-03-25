import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function BackButton() {
  const navigate = useNavigate()

  return (
    <button
      onClick={() => navigate(-1)}
      className="home-btn"
    >
      <ArrowLeft size={20} />
      <span>返回上一页</span>
    </button>
  )
}

export default BackButton