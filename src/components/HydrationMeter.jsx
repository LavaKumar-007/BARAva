function HydrationMeter({ totalAlcoholMl }) {

    let hydration = 100 - (totalAlcoholMl * 0.7)
  
    if (hydration < 0) {
      hydration = 0
    }
  
    let hydrationColor =
      "from-cyan-400 to-blue-500"
  
    let hydrationMessage =
      "Hydration levels stable 💧"
  
    if (hydration <= 70) {
      hydrationColor =
        "from-yellow-400 to-orange-500"
  
      hydrationMessage =
        "Consider drinking some water 🚰"
    }
  
    if (hydration <= 40) {
      hydrationColor =
        "from-orange-500 to-red-500"
  
      hydrationMessage =
        "Hydration levels critical 🔥"
    }
  
    if (hydration <= 15) {
      hydrationColor =
        "from-red-500 to-pink-600"
  
      hydrationMessage =
        "Your body is filing complaints 💀"
    }
  
    return (
  
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl mt-10">
  
        <div className="flex justify-between items-center mb-5">
  
          <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Hydration Meter
          </h1>
  
          <span className="text-2xl font-black text-white">
            {Math.floor(hydration)}%
          </span>
  
        </div>
  
        <div className="w-full h-8 bg-black rounded-full overflow-hidden border border-white/10 mb-5">
  
          <div
            className={`h-full rounded-full bg-gradient-to-r ${hydrationColor} transition-all duration-700`}
            style={{
              width: `${hydration}%`,
            }}
          />
  
        </div>
  
        <div className="bg-black/40 rounded-2xl p-5 border border-white/10">
  
          <p className="text-lg text-gray-300">
            {hydrationMessage}
          </p>
  
        </div>
  
      </div>
  
    )
  
  }
  
  export default HydrationMeter