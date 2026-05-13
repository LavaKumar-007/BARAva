import {
    createContext,
    useContext,
    useEffect,
    useState,
  } from "react"
  
  import { supabase } from "../lib/supabase"
  
  const AuthContext = createContext()
  
  export function AuthProvider({ children }) {
      
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
  
    useEffect(() => {
  
      async function getSession() {
  
        const {
          data: { session },
        } = await supabase.auth.getSession()
  
        setUser(session?.user ?? null)
  
        setLoading(false)
  
      }
  
      getSession()
  
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(
        (_, session) => {
  
          setUser(session?.user ?? null)
  
        }
      )
  
      return () => subscription.unsubscribe()
  
    }, [])
  
    const logout = async () => {
  
      await supabase.auth.signOut()
  
    }
  
    return (
      <AuthContext.Provider
        value={{
          user,
          logout,
          loading,
        }}
      >
        {children}
      </AuthContext.Provider>
    )
  
  }
  
  export function useAuth() {
  
    return useContext(AuthContext)
  
  }