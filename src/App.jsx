import { useEffect } from "react"
import AppRoute from "./routes/AppRoute"
import { supabase } from "./utils/supabaseClient"
import { useAuthStore } from "./store/useAuthStore"

const App = () => {
  const setUser = useAuthStore((state) => state.setUser)

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [setUser])

  return (
    <AppRoute />
  )
}
export default App