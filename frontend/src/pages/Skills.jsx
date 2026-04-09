import { useEffect, useState } from "react";

const Skills=() =>{
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h2>My Skills</h2>
      <p>HTML, CSS, JavaScript, React</p>

      <h3>Users from API:</h3>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default Skills;