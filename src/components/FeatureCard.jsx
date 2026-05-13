import { motion } from "framer-motion"
function FeatureCard({ title, description }) {
    return (
        <motion.div
        whileHover={{ scale: 1.05 }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 transition duration-300 shadow-xl hover:shadow-purple-500/20"
      >
        
        <h2 className="text-2xl font-bold mb-4 text-purple-300">
          {title}
        </h2>
  
        <p className="text-gray-400 leading-relaxed">
          {description}
        </p>
  
      </motion.div>
    )
  }
  
  export default FeatureCard