import FormContainer from "../components/FormContainer"
import LogOutBtn from "../components/LogOutBtn"
import TaskContainer from "../components/TaskContainer"

const HomePage = () => {
    return (
        <div className="home-page">
            <header className="header">
                <h1>Supabase Todo</h1>
                <p>Put your task into the super</p>
            </header>

            <div className="form-container">
                <FormContainer />
            </div>

            <div className="tasks-container">
                <TaskContainer />
            </div>

            <LogOutBtn />
        </div>
    )
}
export default HomePage