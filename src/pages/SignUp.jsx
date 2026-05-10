import { useState } from "react"
import { signNewUserWithEmail } from "../utils/auth"
import { useAuthStore } from "../store/useAuthStore"
import { NavLink } from "react-router"
import GoogleButton from "../components/GoogleButton"

const SignUp = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const isLoading = useAuthStore((state) => state.isLoading);
    const setLoading = useAuthStore((state) => state.setLoading);

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!email || !password) return

        setLoading(true)
        try {
            await signNewUserWithEmail(email, password);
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
                <h2>Sign Up</h2>
                <p>Create an account to start saving your tasks and time.</p>
            </header>

            <div className="form-container">
                <form className="form-el" onSubmit={handleSubmit}>
                    <div className="label-group">
                        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="e.g. johndoe@gmail.com" />

                        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="**********" />
                    </div>

                    <button disabled={isLoading}>
                        {isLoading ? 'Loading...' : 'Sign Up'}
                    </button>
                </form>

                <div style={{ marginBlock: '1rem', textAlign: 'center' }}>or</div>

                <GoogleButton />
            </div>

            <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                <NavLink to="/sign-in">Have an account already?</NavLink>
            </p>
        </div>
    )
}
export default SignUp