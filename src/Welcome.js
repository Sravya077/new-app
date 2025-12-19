import { useLocation } from "react-router-dom";

function Welcome() {
  const location = useLocation();
  const { username } = location.state || {};

  return (
    <div style={{ marginTop: "100px", textAlign: "center" }}>
      <h1>Welcome 🎉</h1>
      <h2>This is {username}</h2>
    </div>
  );
}

export default Welcome;
