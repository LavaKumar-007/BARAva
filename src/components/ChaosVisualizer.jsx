import { motion } from "framer-motion"

function ChaosVisualizer({ estimatedBAC }) {

  const bac = Number(estimatedBAC)

  let intensity = 20

  if (bac >= 0.03) {
    intensity = 40
  }

  if (bac >= 0.06) {
    intensity = 70
  }

  if (bac >= 0.10) {
    intensity = 100
  }

  const bars = Array.from({ length: 20 })

  return (

    <div className="fixed bottom-0 left-0 w-full h-40 flex items-end justify-center gap-2 pointer-events-none z-0 opacity-40">

      {bars.map((_, index) => (

        <motion.div
          key={index}
          animate={{
            height: [
              `${20 + Math.random() * intensity}px`,
              `${40 + Math.random() * intensity}px`,
              `${15 + Math.random() * intensity}px`,
            ],
          }}
          transition={{
            duration: 0.8 + Math.random(),
            repeat: Infinity,
            repeatType: "mirror",
          }}
          className="w-3 rounded-full bg-gradient-to-t from-pink-500 via-purple-500 to-cyan-400 shadow-lg shadow-pink-500/40"
        />

      ))}

    </div>

  )

}

export default ChaosVisualizer