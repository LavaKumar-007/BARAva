function Achievements({
    totalDrinks,
    estimatedBAC,
    totalXP,
    partyStreak,
  }) {
  
    const achievements = []
  
    if (totalDrinks >= 1) {
      achievements.push("🍺 First Sip")
    }
  
    if (totalDrinks >= 5) {
      achievements.push("🔥 Chaos Initiated")
    }
  
    if (estimatedBAC >= 0.10) {
      achievements.push("💀 Blackout Legend")
    }
  
    if (partyStreak >= 7) {
      achievements.push("👑 Party Veteran")
    }
  
    if (totalXP >= 500) {
      achievements.push("⚡ Nightlife God")
    }
  
    return (
  
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl mt-10">
  
        <h1 className="text-4xl font-black mb-8 bg-gradient-to-r from-yellow-300 to-orange-500 bg-clip-text text-transparent">
          Achievements
        </h1>
  
        {achievements.length === 0 ? (
  
          <div className="text-center py-10">
  
            <div className="text-6xl mb-5">
              🏆
            </div>
  
            <p className="text-gray-400 text-lg">
              No achievements unlocked yet.
            </p>
  
          </div>
  
        ) : (
  
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
  
            {achievements.map((achievement, index) => (
  
              <div
                key={index}
                className="bg-black/40 border border-yellow-500/20 rounded-2xl p-5 text-xl font-bold text-white"
              >
                {achievement}
              </div>
  
            ))}
  
          </div>
  
        )}
  
      </div>
  
    )
  
  }
  
  export default Achievements