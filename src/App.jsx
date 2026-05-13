import AuthPage from "./pages/AuthPage"

import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import FeaturesSection from "./components/FeaturesSection"
import DashboardSection from "./components/DashboardSection"
import PartyFeedSection from "./components/PartyFeedSection"
import RecentDrinksSection from "./components/RecentDrinksSection"
import ChaosVisualizer from "./components/ChaosVisualizer"
import CursorGlow from "./components/CursorGlow"
import AddDrinkModal from "./components/AddDrinkModal"
import PartyMap from "./components/PartyMap"

import { supabase } from "./lib/supabase"
import { useEffect, useState } from "react"

import { useAuth } from "./context/AuthContext"

function App() {

  const { user, loading } = useAuth()

  const [showModal, setShowModal] = useState(false)

  const [drinks, setDrinks] = useState([])

  const [partyStreak, setPartyStreak] =
    useState(() => {

      const savedStreak =
        localStorage.getItem("barava-streak")

      if (savedStreak) {
        return Number(savedStreak)
      }

      return 0

    })

  const [visitedPlaces, setVisitedPlaces] =
    useState(() => {

      const savedPlaces =
        localStorage.getItem("barava-places")

      if (savedPlaces) {
        return JSON.parse(savedPlaces)
      }

      return []

    })

    const addDrink = async (newDrink) => {

      const { data, error } =
        await supabase
          .from("drinks")
          .insert([
            {
              user_id: user.id,
              drink_name: newDrink.name,
              alcohol_percent: newDrink.abv,
              calories: newDrink.calories,
              quantity: newDrink.quantity,
              serving_ml: newDrink.servingMl,
            },
          ])
          .select()
    
      if (error) {
    
        alert(error.message)
        return
    
      }
    
      if (data) {
    
        const formattedDrink = {
          id: data[0].id,
          name: data[0].drink_name,
          abv: data[0].alcohol_percent,
          calories: data[0].calories,
          quantity: data[0].quantity,
        }
    
        setDrinks((previousDrinks) => [
          ...previousDrinks,
          formattedDrink,
        ])
    
      }
    
    }

  const clearDrinks = () => {

    setDrinks([])

  }

  const deleteDrink = (indexToDelete) => {

    const updatedDrinks = drinks.filter(
      (_, index) => index !== indexToDelete
    )

    setDrinks(updatedDrinks)

  }

  const addPlace = () => {

    const randomPlaces = [
      "Downtown Pub",
      "Neon Club",
      "Midnight Lounge",
      "Chaos Rooftop",
      "Electric Bar",
      "Moonlight Terrace",
      "Mystery Location 💀",
    ]

    const randomPlace =
      randomPlaces[
        Math.floor(Math.random() * randomPlaces.length)
      ]

    setVisitedPlaces((previousPlaces) => [
      ...previousPlaces,
      randomPlace,
    ])

  }

  useEffect(() => {

    if (drinks.length === 0) return

    const today = new Date().toDateString()

    const lastPartyDate =
      localStorage.getItem("barava-last-party-date")

    if (lastPartyDate !== today) {

      const newStreak = partyStreak + 1

      setPartyStreak(newStreak)

      localStorage.setItem(
        "barava-streak",
        newStreak
      )

      localStorage.setItem(
        "barava-last-party-date",
        today
      )

    }

  }, [drinks, partyStreak])

  useEffect(() => {

    localStorage.setItem(
      "barava-places",
      JSON.stringify(visitedPlaces)
    )

  }, [visitedPlaces])

  useEffect(() => {

    if (!user) return
  
    const fetchDrinks = async () => {
  
      const { data, error } =
        await supabase
          .from("drinks")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", {
            ascending: false,
          })
  
      if (error) {
  
        console.log(error.message)
        return
  
      }
  
      const formattedDrinks =
        data.map((drink) => ({
          id: drink.id,
          name: drink.drink_name,
          abv: drink.alcohol_percent,
          calories: drink.calories,
          quantity: drink.quantity,
          servingMl: drink.serving_ml,
        }))
  
      setDrinks(formattedDrinks)
  
    }
  
    fetchDrinks()
  
  }, [user])

  const feedData = [
    {
      username: "Rahul",
      action:
        "Logged 3 beers and entered philosophical mode.",
      time: "2 mins ago",
      emoji: "🍺",
    },
  ]

  const totalDrinks = drinks.reduce(
    (total, item) => {
      return total + Number(item.quantity)
    },
    0
  )

  const totalCalories = drinks.reduce(
    (total, item) => {
      return total + (
        item.calories * item.quantity
      )
    },
    0
  )

  const totalAlcoholMl = drinks.reduce(
    (total, item) => {

      const alcoholAmount =
        (item.servingMl * (item.abv / 100)) *
        item.quantity

      return total + alcoholAmount

    },
    0
  )

  const estimatedBAC = (
    totalAlcoholMl / 1000
  ).toFixed(2)

  const currentHour =
    new Date().getHours()

  const isNightMode =
    currentHour >= 18 || currentHour <= 5

  const totalXP = drinks.reduce(
    (total, item) => {

      const xpGain =
        (item.abv * item.quantity) +
        (item.calories / 10)

      return total + xpGain

    },
    0
  )

     

  let playerRank = "Sober Civilian 😌"

  let backgroundGlow

  if (isNightMode) {

    backgroundGlow =
      "from-blue-900 via-purple-900 to-black"

  } else {

    backgroundGlow =
      "from-slate-200 via-cyan-100 to-white"

  }

  let chaosLevel = "Chill 😌"

  if (estimatedBAC >= 0.03) {

    backgroundGlow =
      "from-purple-900 via-pink-900 to-black"

    chaosLevel = "Buzzed 🍻"

  }

  if (estimatedBAC >= 0.06) {

    backgroundGlow =
      "from-orange-900 via-red-900 to-black"

    chaosLevel = "Wild 🔥"

  }

  if (estimatedBAC >= 0.10) {

    backgroundGlow =
      "from-red-900 via-pink-900 to-black"

    chaosLevel =
      "Blackout Territory 💀"

  }

  if (totalXP >= 100) {
    playerRank = "Buzzed Rookie 🍺"
  }

  if (totalXP >= 250) {
    playerRank = "Chaos Explorer 🔥"
  }

  if (totalXP >= 500) {
    playerRank = "Nightlife Legend 💀"
  }

  // IMPORTANT:
  // Auth checks AFTER all hooks

  if (loading) {

    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    )

  }

  if (!user) {

    return <AuthPage />

  }

  return (

    <div
      className={`min-h-screen bg-gradient-to-br ${backgroundGlow} text-white overflow-hidden relative transition-all duration-1000`}
    >

      <CursorGlow />

      <ChaosVisualizer
        estimatedBAC={estimatedBAC}
      />

      {showModal && (
        <AddDrinkModal
          closeModal={() =>
            setShowModal(false)
          }
          addDrink={addDrink}
        />
      )}

      <Navbar
        isNightMode={isNightMode}
      />

      <HeroSection
        openModal={() =>
          setShowModal(true)
        }
        isNightMode={isNightMode}
      />

      <FeaturesSection />

      <DashboardSection
        estimatedBAC={estimatedBAC}
        totalCalories={totalCalories}
        totalDrinks={totalDrinks}
        totalAlcoholMl={totalAlcoholMl}
        chaosLevel={chaosLevel}
        totalXP={totalXP}
        playerRank={playerRank}
        partyStreak={partyStreak}
      />

      <PartyFeedSection
        feedData={feedData}
      />

      <PartyMap
        visitedPlaces={visitedPlaces}
        addPlace={addPlace}
      />

      <RecentDrinksSection
        drinks={drinks}
        clearDrinks={clearDrinks}
        deleteDrink={deleteDrink}
      />

    </div>

  )

}

export default App