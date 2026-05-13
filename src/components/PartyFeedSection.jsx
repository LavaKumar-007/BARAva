import PartyFeedCard from "./PartyFeedCard"

function PartyFeedSection({ feedData }) {

  return (

    <section className="relative z-10 px-10 pb-32">

      <div className="text-center mb-16">

        <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Live Party Feed
        </h1>

        <p className="text-gray-400 text-xl">
          Witness the chaos unfolding in real time.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {feedData.map((post, index) => (

          <PartyFeedCard
            key={index}
            username={post.username}
            action={post.action}
            time={post.time}
            emoji={post.emoji}
          />

        ))}

      </div>

    </section>

  )

}

export default PartyFeedSection