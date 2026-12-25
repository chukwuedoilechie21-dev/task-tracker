import { useEffect, useState } from "react";
import {
  addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc,
} from "firebase/firestore";
import { db } from "./firebase.js";

// Tasks live at users/{uid}/tasks in Firestore, so every user only sees their own.
// onSnapshot keeps the list in sync in real time, including across devices.
export function useTasks(uid) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) return;
    setLoading(true);
    const q = query(collection(db, "users", uid, "tasks"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setTasks(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return unsubscribe; // stop listening when the user signs out or the component unmounts
  }, [uid]);

  const tasksRef = () => collection(db, "users", uid, "tasks");
  const taskRef = (id) => doc(db, "users", uid, "tasks", id);

  return {
    tasks,
    loading,
    error,
    addTask: (title) => addDoc(tasksRef(), { title, done: false, createdAt: serverTimestamp() }),
    toggleTask: (task) => updateDoc(taskRef(task.id), { done: !task.done }),
    renameTask: (id, title) => updateDoc(taskRef(id), { title }),
    deleteTask: (id) => deleteDoc(taskRef(id)),
  };
}
