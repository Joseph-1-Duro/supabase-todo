import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../store/useAuthStore"

const PrivateRoute = () => {
    const user = useAuthStore((state) => state.user);

    if (user === null) {
        return <Navigate to="/sign-up" replace />
    }
    return <Outlet />
}

export default PrivateRoute