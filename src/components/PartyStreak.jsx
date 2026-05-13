function PartyStreak({ partyStreak }) {

    let streakMessage = "The chaos begins 🍻"
  
    if (partyStreak >= 3) {
      streakMessage = "Weekend warrior 🔥"
    }
  
    if (partyStreak >= 7) {
      streakMessage = "Certified nightlife creature 💀"
    }
  
    if (partyStreak >= 14) {
      streakMessage = "Legendary chaos entity 👑"
    }
  
    return (
  
      <div className="bg-white/5 border border-orange-500/30 rounded-3xl p-8 backdrop-blur-xl text-center">
  
        <div className="text-6xl mb-5">
          🔥
        </div>
  
        <h1 className="text-5xl font-black text-orange-400 mb-4">
          {partyStreak} Day Streak
        </h1>
  
        <p className="text-gray-300 text-lg">
          {streakMessage}
        </p>
  
      </div>
  
    )
  
  }
  
  export default PartyStreak