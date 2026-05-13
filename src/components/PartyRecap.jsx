function PartyRecap({
    totalDrinks,
    estimatedBAC,
    totalCalories,
    totalXP,
  }) {
  
    let recap = "Quiet night. Responsible behavior detected 😌"
  
    if (totalDrinks >= 3) {
      recap =
        "The night officially entered storytelling territory 🍻"
    }
  
    if (totalDrinks >= 5) {
      recap =
        "Several questionable decisions were successfully unlocked 🔥"
    }
  
    if (estimatedBAC >= 0.08) {
      recap =
        "Reality became optional at some point during the evening 💀"
    }
  
    if (totalXP >= 300) {
      recap =
        "The chaos energy tonight could power an entire nightclub ⚡"
    }
  
    return (
  
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl mt-10">
  
        <h1 className="text-4xl font-black mb-8 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
          Party Recap
        </h1>
  
        <div className="bg-black/40 rounded-2xl p-6 border border-white/10">
  
          <p className="text-2xl leading-relaxed text-gray-200">
            {recap}
          </p>
  
        </div>
  
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">
  
          <div className="bg-black/40 rounded-2xl p-4 text-center">
            <p className="text-gray-400 mb-2">
              Drinks
            </p>
  
            <h2 className="text-3xl font-black text-white">
              {totalDrinks}
            </h2>
          </div>
  
          <div className="bg-black/40 rounded-2xl p-4 text-center">
            <p className="text-gray-400 mb-2">
              BAC
            </p>
  
            <h2 className="text-3xl font-black text-pink-400">
              {estimatedBAC}
            </h2>
          </div>
  
          <div className="bg-black/40 rounded-2xl p-4 text-center">
            <p className="text-gray-400 mb-2">
              Calories
            </p>
  
            <h2 className="text-3xl font-black text-orange-400">
              {totalCalories}
            </h2>
          </div>
  
          <div className="bg-black/40 rounded-2xl p-4 text-center">
            <p className="text-gray-400 mb-2">
              XP
            </p>
  
            <h2 className="text-3xl font-black text-cyan-400">
              {Math.floor(totalXP)}
            </h2>
          </div>
  
        </div>
  
      </div>
  
    )
  
  }
  
  export default PartyRecap