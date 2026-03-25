import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

function HomeButton() {
  return (
    <Link to="/" className="home-btn">
      <Home size={20} />
      <span>返回主页</span>
    </Link>
  )
}

export default HomeButton