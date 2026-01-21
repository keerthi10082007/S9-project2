import { useState } from "react";

function Login() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    if (password === "admin123") {
      setMessage("Login Successful ✅");
    } else {
      setMessage("Invalid Password ❌");
    }
  };

  return (
    <div className="box">
      <h2>Login</h2>

      <input
        type="password"
        placeholder="Enter password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <p>{message}</p>
    </div>
  );
}

export default Login;
