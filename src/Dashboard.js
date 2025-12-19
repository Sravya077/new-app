function Dashboard({ token }) {
  const { username, role } = token.payload;

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome {username}</h1>
      <h2>This is {role}</h2>
    </div>
  );
}

export default Dashboard;
