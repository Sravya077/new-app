import { useState } from "react";

function Login({ setToken }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // ---- MOCK BACKEND JWT CREATION ----
    let role = "EMPLOYEE";

    if (username.toLowerCase() === "admin") {
      role = "ADMIN";
    } else if (
      username.toLowerCase() === "superadmin" ||
      username.toLowerCase() === "super admin"
    ) {
      role = "SUPERADMIN";
    }

    const fakeJwt = {
      header: {
        alg: "HS256",
        typ: "JWT",
      },
      payload: {
        username: username,
        role: role,
        iat: Date.now(),
        exp: Date.now() + 60 * 60 * 1000,
      },
      signature: "mock-signature",
    };

    localStorage.setItem("jwt", JSON.stringify(fakeJwt));
    setToken(fakeJwt);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password (any)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
