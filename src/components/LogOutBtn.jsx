import { useAuthStore } from "../store/useAuthStore";
import { supabase } from "../utils/supabaseClient"

const LogOutBtn = () => {
    const setUser = useAuthStore((state) => state.setUser);

    const logout = async () => {
        const {error } = await supabase.auth.signOut();

        if (error) {
            console.error(error)
            return
        }

        setUser(null)
        alert("Signout successful")
    }

    return (
        <button onClick={logout} aria-label="Log out">Log Out</button>
    )
}
export default LogOutBtn