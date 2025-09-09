import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");

  function handleLogin() {
    if (user === "clarissa" && pass === "1234") {
      setMsg("✅ Login Success");
      setTimeout(() => {
        setPage("home");
        setMsg("");
      }, 500);
    } else {
      setMsg("❌ Wrong details");
    }
  }

  function predictGender() {
    if (name.toLowerCase().endsWith("a")) {
      setGender("👩 Female (guess)");
    } else {
      setGender("👨 Male (guess)");
    }
  }

  return (
    <div className="container">
      {page === "login" ? (
        <div className="login-box">
          <h2>Login Page</h2>
          <input
            placeholder="Username"
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
          <br />
          <input
            type="password"
            placeholder="Password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
          <br />
          <button onClick={handleLogin}>Login</button>
          <p>{msg}</p>
        </div>
      ) : (
        <div className="home-box">
          <h2>Home Page</h2>
          <p>Enter your name to predict gender:</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type a name"
          />
          <button onClick={predictGender}>Predict</button>
          {gender && (
            <div
              className={gender.includes("Female") ? "result-girl" : "result-boy"}
            >
              {gender}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
