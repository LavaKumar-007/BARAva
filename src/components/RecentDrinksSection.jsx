import { motion } from "framer-motion"
function RecentDrinksSection({
    drinks,
    clearDrinks,
    deleteDrink,
  }) {

    return (
  
      <section className="relative z-10 px-10 pb-32">
  
        <div className="text-center mb-16">
  
          <h1 className="text-5xl font-black mb-6 text-purple-400">
            Recent Drinks
          </h1>
  
          <p className="text-gray-400 text-xl mb-6">
            Your latest questionable decisions.
            </p>

            <button
            onClick={clearDrinks}
            className="bg-red-500/20 border border-red-500 hover:bg-red-500/30 transition px-6 py-3 rounded-2xl text-red-400 font-bold"
            >
            Clear Chaos
            </button>
  
        </div>
  
        <div className="space-y-6 max-w-3xl mx-auto">

             {drinks.length === 0 ? (

            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center backdrop-blur-xl">

            <div className="text-7xl mb-6">
                🍻
            </div>

            <h2 className="text-3xl font-black text-white mb-4">
                No Drinks Logged Yet
            </h2>

            <p className="text-gray-400 text-lg">
                Start the party to unlock your chaos analytics.
            </p>

            </div>

        ) : (

            drinks.map((item, index) => (

                <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                        duration: 0.4,
                        delay: index * 0.08,
                        }}
                        className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 flex justify-between items-center"
                    >

                        <div>

                        <h2 className="text-2xl font-bold text-white">
                            {item.name}
                        </h2>

                        <p className="text-gray-400 mb-1">
                            Type: {item.type}
                        </p>

                        <p className="text-gray-400 mb-1">
                            Quantity: {item.quantity}
                        </p>

                        <p className="text-pink-400 mb-1">
                            ABV: {item.abv}%
                        </p>

                        <p className="text-orange-400">
                            Calories: {item.calories * item.quantity}
                        </p>

                        </div>

                        <div className="flex flex-col items-center gap-4">

                            <span className="text-5xl">
                                {item.emoji}
                            </span>

                            <button
                                onClick={() => deleteDrink(index)}
                                className="bg-red-500/20 border border-red-500 hover:bg-red-500/40 transition px-4 py-2 rounded-xl text-red-400"
                            >
                                Delete
                            </button>

                            </div>

                   </motion.div>

    ))

  )}

</div>
  
      </section>
  
    )
  
  }
  
  export default RecentDrinksSection