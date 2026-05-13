import { useState } from "react"
import { supabase } from "../lib/supabase"

function AuthPage() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")

  const [loading, setLoading] = useState(false)
  const [isLogin, setIsLogin] = useState(true)

  const handleAuth = async () => {

    if (!email || !password) return

    if (!isLogin && !username) {
      alert("Please enter a username")
      return
    }

    setLoading(true)

    try {

      if (isLogin) {

        const { error } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          })

        if (error) {

          alert(error.message)

        } else {

          alert("Logged in successfully 🍻")

        }

      } else {

        const { data, error } =
          await supabase.auth.signUp({
            email,
            password,
          })

        if (error) {

          alert(error.message)

        } else {

          const user = data.user

          if (user) {

            const { error: profileError } =
              await supabase
                .from("profiles")
                .insert([
                  {
                    id: user.id,
                    username: username,
                    xp: 0,
                    level: 1,
                    streak: 0,
                    rank: "Rookie",
                  },
                ])

            if (profileError) {

              alert(profileError.message)

            } else {

              alert("Account created 🍺")

            }

          }

        }

      }

    } catch (error) {

      alert("Something went wrong")

    }

    setLoading(false)

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-black text-white px-6">

      <div className="w-full max-w-md bg-zinc-900 p-8 rounded-3xl border border-zinc-800">

        <h1 className="text-4xl font-bold mb-6 text-center text-purple-400">
          BARva
        </h1>

        <div className="flex flex-col gap-4">

          {!isLogin && (
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              className="p-4 rounded-xl bg-zinc-800 outline-none"
            />
          )}

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="p-4 rounded-xl bg-zinc-800 outline-none"
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="p-4 rounded-xl bg-zinc-800 outline-none"
          />

          <button
            onClick={handleAuth}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 transition p-4 rounded-xl font-bold"
          >
            {loading
              ? "Loading..."
              : isLogin
              ? "Login"
              : "Create Account"}
          </button>

          <button
            onClick={() =>
              setIsLogin(!isLogin)
            }
            className="text-sm text-gray-400"
          >
            {isLogin
              ? "Need an account?"
              : "Already have an account?"}
          </button>

        </div>

      </div>

    </div>

  )

}

export default AuthPage