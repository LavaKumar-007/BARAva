import { useState } from "react"
import { motion } from "framer-motion"

import drinkDatabase from "../data/drinkDatabase"

function AddDrinkModal({ closeModal, addDrink }) {

  const categories = Object.keys(drinkDatabase)

  const [drinkType, setDrinkType] = useState(categories[0])

  const [selectedDrink, setSelectedDrink] = useState(
    drinkDatabase[categories[0]][0]
  )

  const [quantity, setQuantity] = useState(1)

  const increaseQuantity = () => {
    setQuantity(quantity + 1)
  }

  const decreaseQuantity = () => {

    if (quantity > 1) {
      setQuantity(quantity - 1)
    }

  }

  const handleTypeChange = (e) => {

    const newType = e.target.value

    setDrinkType(newType)

    setSelectedDrink(drinkDatabase[newType][0])

  }

  const handleBrandChange = (e) => {

    const selectedName = e.target.value

    const foundDrink = drinkDatabase[drinkType].find(
      (drink) => drink.name === selectedName
    )

    setSelectedDrink(foundDrink)

  }

  const handleSubmit = () => {

    addDrink({
      ...selectedDrink,
      quantity,
      type: drinkType,
    })

    closeModal()

  }

  return (

    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-50 px-6">

      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-[#111111] border border-white/10 rounded-3xl p-8 w-full max-w-lg shadow-2xl shadow-purple-900/30"
      >

        <h1 className="text-4xl font-black mb-8 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Add Your Chaos
        </h1>

        {/* Drink Type */}
        <div className="mb-6">

          <label className="block mb-3 text-gray-300 font-semibold">
            Drink Type
          </label>

          <select
            value={drinkType}
            onChange={handleTypeChange}
            className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-purple-500"
          >

            {categories.map((type) => (

              <option
                key={type}
                value={type}
              >
                {type}
              </option>

            ))}

          </select>

        </div>

        {/* Brand */}
        <div className="mb-6">

          <label className="block mb-3 text-gray-300 font-semibold">
            Brand
          </label>

          <select
            value={selectedDrink.name}
            onChange={handleBrandChange}
            className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-pink-500"
          >

            {drinkDatabase[drinkType].map((drink) => (

              <option
                key={drink.name}
                value={drink.name}
              >
                {drink.name}
              </option>

            ))}

          </select>

        </div>

        {/* Drink Details */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-8 backdrop-blur-xl">

          <div className="flex justify-between mb-3">

            <span className="text-gray-400">
              Alcohol %
            </span>

            <span className="font-bold text-pink-400">
              {selectedDrink.abv}%
            </span>

          </div>

          <div className="flex justify-between mb-3">

            <span className="text-gray-400">
              Calories
            </span>

            <span className="font-bold text-orange-400">
              {selectedDrink.calories}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-400">
              Serving Size
            </span>

            <span className="font-bold text-purple-400">
              {selectedDrink.servingMl}ml
            </span>

          </div>

        </div>

        {/* Quantity */}
        <div className="mb-10">

          <label className="block mb-4 text-gray-300 font-semibold text-center">
            Number Of Drinks
          </label>

          <div className="flex justify-center items-center gap-6">

            <button
              onClick={decreaseQuantity}
              className="w-14 h-14 rounded-2xl bg-red-500/20 border border-red-500 text-3xl hover:scale-110 transition"
            >
              −
            </button>

            <div className="bg-white/5 border border-white/10 rounded-2xl px-10 py-5 text-2xl font-bold backdrop-blur-xl shadow-lg shadow-purple-900/20">

              {quantity} {selectedDrink.emoji}

            </div>

            <button
              onClick={increaseQuantity}
              className="w-14 h-14 rounded-2xl bg-green-500/20 border border-green-500 text-3xl hover:scale-110 transition"
            >
              +
            </button>

          </div>

        </div>

        {/* Buttons */}
        <div className="flex gap-4">

          <button
            onClick={closeModal}
            className="flex-1 py-4 rounded-2xl border border-white/10 hover:bg-white/5 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 transition font-bold shadow-lg shadow-purple-700/40"
          >
            Add Drink
          </button>

        </div>

      </motion.div>

    </div>

  )

}

export default AddDrinkModal