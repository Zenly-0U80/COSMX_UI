import { useState } from 'react'

// 图片显示组件，支持加载失败显示占位符
function ImageDisplay({
  src,
  alt,
  className = '',
  placeholderText = '图片加载中...',
  placeholderIcon = '📷'
}) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div className={`image-placeholder ${className}`}>
        <div className="flex flex-col items-center justify-center text-center p-4">
          <div className="text-5xl mb-3">{placeholderIcon}</div>
          <p className="text-lg font-medium text-white/80 mb-1">{alt}</p>
          <p className="text-sm text-white/50">{placeholderText}</p>
          <p className="text-xs text-white/30 mt-2">路径：{src}</p>
        </div>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`object-contain ${className}`}
      onError={() => setError(true)}
    />
  )
}

export default ImageDisplay