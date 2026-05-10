import { useState } from "react";
import { supabase } from "../utils/supabaseClient";

const FormContainer = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [categoryId, setCategoryId] = useState(1);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!title || !description) return;

        const { error } = await supabase.from("tasks").insert({
            title,
            description,
            category_id: categoryId,
        })

        if (error) {
            alert(error.message)
            return;
        } else {
            setTitle("");
            setDescription("");
            setCategoryId(1);
        }
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
                rows={10}
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{resize: "none"}}
            />
            <select 
                value={categoryId} 
                onChange={(e) => setCategoryId(Number(e.target.value))}
                aria-label="Select Category"
                className="select"
            >
                <option value={1}>Work</option>
                <option value={2}>School</option>
                <option value={3}>Games</option>
            </select>
            <button className="submit-btn">Submit</button>
        </form>
    )
}
export default FormContainer