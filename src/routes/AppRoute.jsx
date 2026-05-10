import { BrowserRouter, Route, Routes } from "react-router"
import PrivateRoute from "./PrivateRoute"
import SignUp from "../pages/SignUp"
import HomePage from "../pages/HomePage"
import SignIn from "../pages/SignIn"

const AppRoute = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PrivateRoute />}>
                    <Route path="/" element={<HomePage />} />
                </Route>

                <Route path="/sign-up" element={<SignUp />} />
                <Route path="/sign-in" element={<SignIn />} />
                <Route path="*" element={<div>Page not found</div>} />
            </Routes>
        </BrowserRouter>
    )
}
export default AppRoute