import { signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

function Dashboard() {
  const navigate = useNavigate();

  // STATES
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  const [goals, setGoals] = useState(
    JSON.parse(localStorage.getItem("goals")) || [],
  );

  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || [],
  );

  const [expenses, setExpenses] = useState(
    JSON.parse(localStorage.getItem("expenses")) || [],
  );

  const [darkMode, setDarkMode] = useState(false);

  const [newTask, setNewTask] = useState("");
  const [newGoal, setNewGoal] = useState("");
  const [newNote, setNewNote] = useState("");
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  // TIMER
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // SAVE DATA
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("goals", JSON.stringify(goals));
    localStorage.setItem("notes", JSON.stringify(notes));
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [tasks, goals, notes, expenses]);

  // FUNCTIONS
  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks([...tasks, { text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const addGoal = () => {
    if (!newGoal.trim()) return;

    setGoals([...goals, { text: newGoal, completed: false }]);
    setNewGoal("");
  };

  const toggleGoal = (index) => {
    const updated = [...goals];
    updated[index].completed = !updated[index].completed;
    setGoals(updated);
  };

  const addNote = () => {
    if (!newNote.trim()) return;

    setNotes([...notes, newNote]);
    setNewNote("");
  };

  const addExpense = () => {
    if (!expenseTitle || !expenseAmount) return;

    setExpenses([
      ...expenses,
      {
        title: expenseTitle,
        amount: Number(expenseAmount),
      },
    ]);

    setExpenseTitle("");
    setExpenseAmount("");
  };

  const totalExpense = expenses.reduce((total, item) => total + item.amount, 0);

  // LOGOUT
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  // CARD STYLE
  const cardStyle = {
    background: darkMode ? "#1f2937" : "#ffffff",
    padding: "20px",
    borderRadius: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    color: darkMode ? "white" : "black",
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: darkMode ? "#111827" : "#f3f4f6",
        color: darkMode ? "white" : "black",
      }}
    >
      {/* SIDEBAR */}
      <div
        style={{
          width: "240px",
          background: darkMode ? "#0f172a" : "#2563eb",
          color: "white",
          padding: "25px",
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>Smart Life 🚀</h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <a href="#tasks" style={linkStyle}>
            📋 Tasks
          </a>
          <a href="#goals" style={linkStyle}>
            🎯 Goals
          </a>
          <a href="#notes" style={linkStyle}>
            📝 Notes
          </a>
          <a href="#expenses" style={linkStyle}>
            💰 Expenses
          </a>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            marginTop: "30px",
            padding: "12px",
            width: "100%",
            border: "none",
            borderRadius: "10px",
            background: "white",
            cursor: "pointer",
          }}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "15px",
            padding: "12px",
            width: "100%",
            border: "none",
            borderRadius: "10px",
            background: "#dc2626",
            color: "white",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div
        style={{
          flex: 1,
          padding: "30px",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            ...cardStyle,
            marginBottom: "30px",
            background: "linear-gradient(to right,#2563eb,#7c3aed)",
            color: "white",
          }}
        >
          <h1>Good Morning, Gopichand 👋</h1>

          <p>Stay productive and achieve your goals today 🚀</p>

          <h2 style={{ marginTop: "15px" }}>⏱️ {time.toLocaleTimeString()}</h2>
        </div>

        {/* STATS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div style={cardStyle}>
            <h2 style={{ color: "#2563eb" }}>📋 Tasks</h2>
            <h1>{tasks.length}</h1>
          </div>

          <div style={cardStyle}>
            <h2 style={{ color: "#7c3aed" }}>🎯 Goals</h2>
            <h1>{goals.length}</h1>
          </div>

          <div style={cardStyle}>
            <h2 style={{ color: "#16a34a" }}>📝 Notes</h2>
            <h1>{notes.length}</h1>
          </div>

          <div style={cardStyle}>
            <h2 style={{ color: "#f59e0b" }}>💰 Expenses</h2>
            <h1>₹{totalExpense}</h1>
          </div>
        </div>

        {/* TASKS */}
        <section id="tasks">
          <h1 style={sectionTitle}>📋 My Tasks</h1>

          <div style={inputRow}>
            <input
              placeholder="Enter Task"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              style={inputStyle}
            />

            <button onClick={addTask} style={blueBtn}>
              Add Task
            </button>
          </div>

          <div style={gridStyle}>
            {tasks.map((task, index) => (
              <div key={index} style={cardStyle}>
                <h3
                  style={{
                    color: darkMode ? "white" : "black",
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </h3>

                <div style={{ marginTop: "15px" }}>
                  <button onClick={() => toggleTask(index)} style={greenBtn}>
                    Complete
                  </button>

                  <button onClick={() => deleteTask(index)} style={redBtn}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GOALS */}
        <section id="goals">
          <h1 style={sectionTitle}>🎯 Goals</h1>

          <div style={inputRow}>
            <input
              placeholder="Enter Goal"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              style={inputStyle}
            />

            <button onClick={addGoal} style={blueBtn}>
              Add Goal
            </button>
          </div>

          <div style={gridStyle}>
            {goals.map((goal, index) => (
              <div key={index} style={cardStyle}>
                <h3
                  style={{
                    color: darkMode ? "white" : "black",
                    textDecoration: goal.completed ? "line-through" : "none",
                  }}
                >
                  {goal.text}
                </h3>

                <button onClick={() => toggleGoal(index)} style={greenBtn}>
                  Done
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* NOTES */}
        <section id="notes">
          <h1 style={sectionTitle}>📝 Notes</h1>

          <div style={inputRow}>
            <input
              placeholder="Write Note"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              style={inputStyle}
            />

            <button onClick={addNote} style={blueBtn}>
              Add Note
            </button>
          </div>

          <div style={gridStyle}>
            {notes.map((note, index) => (
              <div key={index} style={cardStyle}>
                <p>{note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EXPENSES */}
        <section id="expenses">
          <h1 style={sectionTitle}>💰 Expenses</h1>

          <div style={inputRow}>
            <input
              placeholder="Expense Name"
              value={expenseTitle}
              onChange={(e) => setExpenseTitle(e.target.value)}
              style={inputStyle}
            />

            <input
              placeholder="Amount"
              value={expenseAmount}
              onChange={(e) => setExpenseAmount(e.target.value)}
              style={inputStyle}
            />

            <button onClick={addExpense} style={blueBtn}>
              Add
            </button>
          </div>

          <div style={gridStyle}>
            {expenses.map((expense, index) => (
              <div key={index} style={cardStyle}>
                <h3>{expense.title}</h3>
                <p>₹{expense.amount}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// STYLES
const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
};

const sectionTitle = {
  marginTop: "50px",
  marginBottom: "20px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
  gap: "20px",
};

const inputRow = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
  marginBottom: "20px",
};

const inputStyle = {
  flex: 1,
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #ccc",
};

const blueBtn = {
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "10px",
  cursor: "pointer",
};

const greenBtn = {
  backgroundColor: "#16a34a",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer",
};

const redBtn = {
  backgroundColor: "#dc2626",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Dashboard;
