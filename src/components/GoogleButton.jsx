import { supabase } from "../utils/supabaseClient"
import { useAuthStore } from "../store/useAuthStore"

const GoogleButton = () => {
    const setLoading = useAuthStore((state) => state.setLoading)
    const isLoading = useAuthStore((state) => state.isLoading)

    const handleGoogleSignIn = async () => {
        setLoading(true)
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: window.location.origin,
                    queryParams: {
                        prompt: 'select_account',
                        access_type: 'offline',
                    },
                }
            })
            if (error) throw error
            // Do not setLoading(false) here; let the browser redirect while in loading state.
        } catch (error) {
            alert(error.message)
            setLoading(false)
        }
    }

    return (
        <button
            onClick={handleGoogleSignIn}
            className="google-btn"
            disabled={isLoading}
            aria-label="Sign in with Google"
        >
            {isLoading ? "Connecting..." : "Continue with Google"}
        </button>
    )
}

export default GoogleButton
