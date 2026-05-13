import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("Login Successful 🚀");

      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(to right,rgb(17, 24, 39),rgb(37, 99, 235))",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          borderRadius: "25px",
          padding: "40px 30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "38px",
            marginBottom: "10px",
            fontWeight: "bold",
          }}
        >
          Smart Life Dashboard 🚀
        </h1>

        <p
          style={{
            color: "#d1d5db",
            marginBottom: "30px",
            fontSize: "15px",
          }}
        >
          Manage Tasks, Goals, Habits & Expenses Easily
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            fontSize: "15px",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "25px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            fontSize: "15px",
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "14px",
            background:
              "linear-gradient(to right,rgb(37, 99, 235),rgb(14, 165, 233))",
            border: "none",
            borderRadius: "12px",
            color: "white",
            fontSize: "17px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Login
        </button>

        <div
          style={{
            marginTop: "25px",
            fontSize: "14px",
            color: "#d1d5db",
          }}
        >
          Don't have an account?
          <Link
            to="/register"
            style={{
              color: "#93c5fd",
              marginLeft: "6px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Register
          </Link>
        </div>

        <div
          style={{
            marginTop: "35px",
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.15)",
              padding: "10px 15px",
              borderRadius: "12px",
              fontSize: "13px",
            }}
          >
            📋 Tasks
          </div>

          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.15)",
              padding: "10px 15px",
              borderRadius: "12px",
              fontSize: "13px",
            }}
          >
            💰 Expenses
          </div>

          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.15)",
              padding: "10px 15px",
              borderRadius: "12px",
              fontSize: "13px",
            }}
          >
            🎯 Goals
          </div>

          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.15)",
              padding: "10px 15px",
              borderRadius: "12px",
              fontSize: "13px",
            }}
          >
            🔥 Habits
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
