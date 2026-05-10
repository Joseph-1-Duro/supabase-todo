import { useState } from "react";

const TaskItem = ({ id, title, description, deleteFn, editFn }) => {
    const [ newTitle, setNewTitle ] = useState("");

    const handleTitleChange = async (e) => {
        e.preventDefault();

        if (!newTitle) return

        editFn(newTitle, id)

        setNewTitle("");
    }

    return (
        <div className="task-el">
            <p>{title}</p>
            <p>{description}</p>
            <button onClick={() => deleteFn(id)}>Delete</button>

            <form onSubmit={handleTitleChange}>
                <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
                <button>Change Title</button>
            </form>
        </div>
    )
}
export default TaskItem