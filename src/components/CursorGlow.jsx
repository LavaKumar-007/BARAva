import { useEffect, useState } from "react"

function CursorGlow() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  useEffect(() => {

    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener("mousemove", moveCursor)

    return () => {
      window.removeEventListener("mousemove", moveCursor)
    }

  }, [])

  return (
    <div
      className="pointer-events-none fixed z-50 w-64 h-64 rounded-full bg-purple-500/20 blur-3xl"
      style={{
        left: position.x - 128,
        top: position.y - 128,
      }}
    />
  )
}

export default CursorGlow