import DashboardCard from "./DashboardCard"
import BACMeter from "./BACMeter"
import SoberTimer from "./SoberTimer"
import PartyStreak from "./PartyStreak"
import Achievements from "./Achievements"
import PartyRecap from "./PartyRecap"
import HydrationMeter from "./HydrationMeter"

function DashboardSection({
    estimatedBAC,
    totalCalories,
    totalDrinks,
    totalAlcoholMl,
    chaosLevel,
    totalXP,
    playerRank,
    partyStreak,
  }) {

  return (

    <section className="relative z-10 px-10 pb-32">

      <div className="mb-14 text-center">

        <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
          Tonight's Chaos
        </h1>

        <p className="text-gray-400 text-xl">
          Real-time nightlife stats with questionable life decisions.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">

            <DashboardCard
            title="Calories"
            value={totalCalories}
            color="text-orange-400"
            />

            <DashboardCard
            title="Drinks Logged"
            value={totalDrinks}
            color="text-purple-400"
            />

            <DashboardCard
            title="Chaos Level"
            value={chaosLevel}
            color="text-red-400"
            />

            <DashboardCard
            title="Alcohol ML"
            value={totalAlcoholMl.toFixed(1)}
            color="text-pink-400"
            />

            <DashboardCard
            title="Party XP"
            value={Math.floor(totalXP)}
            color="text-cyan-400"
            />

            </div>
            <PartyStreak
                partyStreak={partyStreak}
                />
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl mb-10 text-center">

                <p className="text-gray-400 mb-4 text-lg">
                Current Party Rank
                </p>

                <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                {playerRank}
                </h1>

                </div>

        <BACMeter
        estimatedBAC={estimatedBAC}
        />
         <div className="mt-10">
           <SoberTimer
            totalAlcoholMl={totalAlcoholMl}
            />

            </div>
            <Achievements
            totalDrinks={totalDrinks}
            estimatedBAC={estimatedBAC}
            totalXP={totalXP}
            partyStreak={partyStreak}
            />
            <PartyRecap
            totalDrinks={totalDrinks}
            estimatedBAC={estimatedBAC}
            totalCalories={totalCalories}
            totalXP={totalXP}
            />
            <HydrationMeter
            totalAlcoholMl={totalAlcoholMl}
            />

    </section>

  )

}

export default DashboardSection