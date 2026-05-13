import { motion } from "framer-motion"

function DashboardCard({ title, value, color }) {
  return (

    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-xl"
    >

      <p className="text-gray-400 mb-3">
        {title}
      </p>

      <h1 className={`text-5xl font-black ${color}`}>
        {value}
      </h1>

    </motion.div>

  )
}

export default DashboardCard