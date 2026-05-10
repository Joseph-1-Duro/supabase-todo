import { useState } from "react"
import { useEffect } from "react"
import { supabase } from "../utils/supabaseClient";
import TaskItem from "./TaskItem";

const TaskContainer = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const { data, error } = await supabase.from("tasks").select("*");

      if (error) {
        alert(error.message)
        return
      }

      if (data) {
        setTasks(data)
      }
    }
    fetchTasks();

    const channel = supabase
      .channel("tasks-channel")
      .on("postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "tasks"
        },
        (payload) => {
          console.log(payload)
          if (payload.eventType === 'INSERT') {
            setTasks((prev) => [...prev, payload.new]);
          }

          else if (payload.eventType === 'UPDATE') {
            setTasks((prev) =>
              prev.map((task) => task.id === payload.new.id ? payload.new : task)
            );
          }

          else if (payload.eventType === 'DELETE') {
            setTasks((prev) =>
              prev.filter((task) => task.id !== payload.old.id)
            );
          }
        }
      ).subscribe((status) => console.log(status));

    return () => {
      supabase.removeChannel(channel);
    };
  }, [])

  const deleteTask = async (id) => {
    const { error } = await supabase.from("tasks").delete().eq("id", id);

    if (error) {
      alert(error.message)
      return
    }

    console.log("successfully deleted")
  }

  const editTitle = async (title, id) => {
    const { error } = await supabase.from("tasks").update({ title }).eq("id", id);

    if (error) {
      alert(error.message)
      return
    }

    alert("succesfully edited")
  }

  return (
    <div>
      <h4>Task List</h4>

      {tasks.map((task) => {
        return (
          <TaskItem key={task.id} {...task} deleteFn={deleteTask} editFn={editTitle} />
        )
      })}
    </div>
  )
}
export default TaskContainer