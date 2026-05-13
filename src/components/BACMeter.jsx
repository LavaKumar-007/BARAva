import { motion } from "framer-motion"

function BACMeter({ estimatedBAC }) {

  const bacValue = Number(estimatedBAC)

  let meterColor = "from-green-400 to-green-600"

  let status = "Chill 😌"

  let width = "15%"

  if (bacValue >= 0.03) {
    meterColor = "from-yellow-400 to-orange-500"
    status = "Buzzed 🍻"
    width = "40%"
  }

  if (bacValue >= 0.06) {
    meterColor = "from-orange-500 to-red-500"
    status = "Wild 🔥"
    width = "70%"
  }

  if (bacValue >= 0.10) {
    meterColor = "from-red-500 to-pink-600"
    status = "Blackout Territory 💀"
    width = "100%"
  }

  return (

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-2xl font-bold text-white">
          BAC Meter
        </h2>

        <span className="text-pink-400 font-bold text-xl">
          {estimatedBAC}
        </span>

      </div>

      <div className="w-full h-8 bg-black rounded-full overflow-hidden border border-white/10 mb-5">

        <motion.div
          initial={{ width: 0 }}
          animate={{ width }}
          transition={{ duration: 0.8 }}
          className={`h-full rounded-full bg-gradient-to-r ${meterColor} shadow-lg`}
        />

      </div>

      <div className="flex justify-between items-center">

        <p className="text-gray-400">
          Current Status
        </p>

        <p className="font-bold text-white">
          {status}
        </p>

      </div>

    </div>

  )

}

export default BACMeter