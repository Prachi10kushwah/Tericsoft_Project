import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=12")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Something went wrong!");
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data.results);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="container">
      <h1>User Directory</h1>
      <div className="grid">
        {users.map((user, index) => (
          <div className="card" key={index}>
            <img src={user.picture.large} alt="profile" />
            <h3>
              {user.name.first} {user.name.last}
            </h3>
            <p>{user.email}</p>
            <span>{user.location.country}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;