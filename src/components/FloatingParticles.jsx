import { motion } from "framer-motion"

function FloatingParticles() {

  const particles = Array.from({ length: 20 })

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {particles.map((_, index) => (

        <motion.div
          key={index}

          className="absolute w-3 h-3 bg-purple-500 rounded-full opacity-20"

          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}

          animate={{
            y: [null, -100, 100],
            x: [null, 50, -50],
          }}

          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: "mirror",
          }}
        />

      ))}

    </div>
  )
}

export default FloatingParticles