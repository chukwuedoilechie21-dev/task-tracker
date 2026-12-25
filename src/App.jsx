import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider, isConfigured } from "./firebase.js";
import { useTasks } from "./useTasks.js";
import TaskItem from "./TaskItem.jsx";
import { FILTERS, cleanTitle, countRemaining, filterTasks } from "./tasks.js";

function SetupNotice() {
  return (
    <main className="card">
      <h1>Task Tracker</h1>
      <p>Firebase isn't configured yet. Copy <code>.env.example</code> to <code>.env</code>,
        fill in your Firebase project's values, and restart the dev server. See the README.</p>
    </main>
  );
}

function SignIn({ error, onSignIn }) {
  return (
    <main className="card center">
      <h1>Task Tracker</h1>
      <p>Sign in to keep your tasks synced across devices.</p>
      <button className="primary" onClick={onSignIn}>Sign in with Google</button>
      {error && <p className="error">{error}</p>}
    </main>
  );
}

function Tracker({ user }) {
  const { tasks, loading, error, addTask, toggleTask, renameTask, deleteTask } = useTasks(user.uid);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  function submit(e) {
    e.preventDefault();
    const title = cleanTitle(text);
    if (!title) return;
    addTask(title);
    setText("");
  }

  const visible = filterTasks(tasks, filter);

  return (
    <main className="card">
      <header>
        <h1>Task Tracker</h1>
        <div className="user">
          <span>{user.displayName || user.email}</span>
          <button onClick={() => signOut(auth)}>Sign out</button>
        </div>
      </header>

      <form onSubmit={submit} className="add">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a task" maxLength={200} />
        <button className="primary" type="submit">Add</button>
      </form>

      <nav className="filters">
        {FILTERS.map((f) => (
          <button key={f} className={f === filter ? "active" : ""} onClick={() => setFilter(f)}>
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
        <span className="count">{countRemaining(tasks)} left</span>
      </nav>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="muted">Loading...</p>
      ) : visible.length === 0 ? (
        <p className="muted">{tasks.length === 0 ? "No tasks yet. Add one above." : "Nothing in this view."}</p>
      ) : (
        <ul>
          {visible.map((t) => (
            <TaskItem key={t.id} task={t} onToggle={toggleTask} onRename={renameTask} onDelete={deleteTask} />
          ))}
        </ul>
      )}
    </main>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isConfigured) return;
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setReady(true);
    });
  }, []);

  async function handleSignIn() {
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      if (e.code !== "auth/popup-closed-by-user") setError(e.message);
    }
  }

  if (!isConfigured) return <SetupNotice />;
  if (!ready) return <main className="card center"><p className="muted">Loading...</p></main>;
  return user ? <Tracker user={user} /> : <SignIn error={error} onSignIn={handleSignIn} />;
}
