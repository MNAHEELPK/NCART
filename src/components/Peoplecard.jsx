import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Peoplecard() {
  const [people, setPeople] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setPeople(data));
  }, []);

  return (
    <div style={{ 
      display: "flex", 
      flexWrap: "wrap", 
      gap: "20px", 
      justifyContent: "center",
      padding: "20px"
    }}>
      {people.map(person => (
        <Link 
          key={person.id} 
          to="/Card" 
          state={person} 
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <div style={{
            border: "1px solid #ddd",
            padding: "15px",
            width: "220px",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            cursor: "pointer",
            transition: "0.3s",
            backgroundColor: "white"
          }}>
            <h3> {person.name}</h3>
            <p > {person.email}</p>
            <p > {person.phone}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
