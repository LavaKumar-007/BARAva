import FeatureCard from "./FeatureCard"

function FeaturesSection() {

  return (

    <section className="relative z-10 px-10 pb-20">

      <h2 className="text-5xl font-bold text-center mb-16 text-white">
        Nightlife Features
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        <FeatureCard
          title="Live BAC"
          description="Track your estimated party level in real time with chaotic visual feedback."
        />

        <FeatureCard
          title="Party Feed"
          description="See what your friends are drinking and react to their chaos instantly."
        />

        <FeatureCard
          title="Morning Recap"
          description="Wake up to hilarious summaries, stats, calories, and regret analysis."
        />

        <FeatureCard
          title="Pub Crawl Maps"
          description="Track your nightlife journey across bars, clubs, and unforgettable mistakes."
        />

      </div>

    </section>

  )

}

export default FeaturesSection