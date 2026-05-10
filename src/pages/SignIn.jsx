import { useState } from "react"
import { useAuthStore } from "../store/useAuthStore"
import { signInWithEmail } from "../utils/auth"
import GoogleButton from "../components/GoogleButton"
import { NavLink } from "react-router"

const SignIn = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const isLoading = useAuthStore((state) => state.isLoading);
    const setLoading = useAuthStore((state) => state.setLoading);
    const setUser = useAuthStore((state) => state.setUser);

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!email || !password) return

        setLoading(true)
        try {
            const user = await signInWithEmail(email, password);
            setUser(user);
        } catch (error) {
            alert(error.message)
        } finally {
            setLoading(false)
            setEmail('')
            setPassword('')
        }
    }

    return (
        <div className="signup-page">
            <header className="header">
                <h2>Sign In</h2>
                <p>Login to continue using our database for your ideas.</p>
            </header>

            <div className="form-container">
                <form className="form-el" onSubmit={handleSubmit}>
                    <div className="label-group">
                        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="e.g. johndoe@gmail.com" />

                        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="**********" />
                    </div>

                    <button disabled={isLoading}>
                        {isLoading ? 'Loading...' : 'Sign In'}
                    </button>
                </form>

                <div style={{ marginBlock: '1rem', textAlign: 'center' }}>or</div>

                <GoogleButton />
            </div>

            <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                <NavLink to="/sign-up">Don't have an account?</NavLink>
            </p>
        </div>
    )
}
export default SignIn