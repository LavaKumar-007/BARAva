function SoberTimer({ totalAlcoholMl }) {

    const soberHours = (totalAlcoholMl / 10).toFixed(1)
  
    let message = "You are good 😌"
  
    if (soberHours >= 2) {
      message = "Hydrate yourself 💧"
    }
  
    if (soberHours >= 5) {
      message = "Order some food 🍕"
    }
  
    if (soberHours >= 8) {
      message = "Tomorrow may be difficult 💀"
    }
  
    return (
  
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
  
        <h2 className="text-3xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Sober Timer
        </h2>
  
        <div className="flex items-center justify-between mb-6">
  
          <div>
  
            <p className="text-gray-400 mb-2">
              Estimated Time To Sober
            </p>
  
            <h1 className="text-5xl font-black text-white">
              {soberHours}h
            </h1>
  
          </div>
  
          <div className="text-6xl">
            ⏳
          </div>
  
        </div>
  
        <div className="bg-black/40 rounded-2xl p-4 border border-white/10">
  
          <p className="text-lg text-gray-300">
            {message}
          </p>
  
        </div>
  
      </div>
  
    )
  
  }
  
  export default SoberTimer