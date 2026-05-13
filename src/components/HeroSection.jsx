import { motion } from "framer-motion"

function HeroSection({
    openModal,
    isNightMode,
  }) {

  return (

    <motion.section
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center justify-center text-center h-[80vh] relative z-10 px-6"
    >

      <h1 className="text-7xl md:text-8xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
        {isNightMode
        ? "Track The Chaos"
        : "Recover From The Chaos"}
      </h1>

      <p className="text-gray-400 text-xl max-w-2xl leading-relaxed mb-10">
        The nightlife tracking experience nobody asked for
        but everyone at the party ends up using.
      </p>

      <div className="flex gap-6">

        <button
          onClick={openModal}
          className="bg-purple-600 hover:bg-purple-500 px-8 py-4 rounded-2xl text-lg font-semibold transition duration-300 shadow-lg shadow-purple-700/40"
        >
          Start Party
        </button>

      </div>

    </motion.section>

  )

}

export default HeroSection