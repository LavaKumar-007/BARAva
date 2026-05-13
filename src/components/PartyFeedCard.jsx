import { motion } from "framer-motion"

function PartyFeedCard({ username, action, time, emoji }) {

  return (

    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-lg"
    >

      <div className="flex items-center justify-between mb-4">

        <h2 className="text-xl font-bold text-white">
          {username}
        </h2>

        <span className="text-3xl">
          {emoji}
        </span>

      </div>

      <p className="text-gray-300 mb-4">
        {action}
      </p>

      <div className="flex justify-between items-center">

        <span className="text-sm text-gray-500">
          {time}
        </span>

        <div className="flex gap-3 text-gray-400">

          <button className="hover:text-pink-400 transition">
            🔥
          </button>

          <button className="hover:text-purple-400 transition">
            💀
          </button>

          <button className="hover:text-yellow-400 transition">
            🍻
          </button>

        </div>

      </div>

    </motion.div>

  )
}

export default PartyFeedCard