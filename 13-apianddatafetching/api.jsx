import { useState, useEffect } from "react";

// 1. Fetch users from https://jsonplaceholder.typicode.com/users.
// Display all user names.

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setUsers(response.data));
  }, []);

  return (
    <div>
      {users.map((user) => {
        <p key={user.id}>{user.name}</p>;
      })}
    </div>
  );
}

// 2. Fetch posts from https://jsonplaceholder.typicode.com/posts.
// Display all post titles.

import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => setUsers(response.data));
  }, []);

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>{user.title}</p>
      ))}
    </div>
  );
}

// 3. Fetch todos from https://jsonplaceholder.typicode.com/todos.
// Display all todo titles.



// 4. Fetch users from https://jsonplaceholder.typicode.com/users.
// Display the name and email of each user.

// 5. Fetch posts from https://jsonplaceholder.typicode.com/posts.
// Display only the first 5 post titles.

// 6. Fetch users from https://jsonplaceholder.typicode.com/users.
// Display the users inside a list using map().

// 7. Fetch users from https://jsonplaceholder.typicode.com/users.
// Display a loading message while fetching the data.

// 8. Fetch users from https://jsonplaceholder.typicode.com/users.
// Display an error message if the request fails.

// 9. Fetch users from https://jsonplaceholder.typicode.com/users.
// Display a loading message and handle errors.

// 10. Fetch posts from https://jsonplaceholder.typicode.com/posts.
// Display the total number of posts.

// 11. Fetch users from https://jsonplaceholder.typicode.com/users.
// Display only users who live in a city called "Gwenborough".

// 12. Fetch users from https://jsonplaceholder.typicode.com/users.
// Add a button that fetches the users when clicked.

// 13. Fetch posts from https://jsonplaceholder.typicode.com/posts.
// Add a button that fetches the posts when clicked.

// 14. Fetch users from https://jsonplaceholder.typicode.com/users.
// Add an input to search users by name.

// 15. Fetch posts from https://jsonplaceholder.typicode.com/posts.
// Add an input to search posts by title.

// 16. Fetch todos from https://jsonplaceholder.typicode.com/todos.
// Display only completed todos.

// 17. Fetch todos from https://jsonplaceholder.typicode.com/todos.
// Display only incomplete todos.

// 18. Fetch users from https://jsonplaceholder.typicode.com/users.
// Add a button that shows the user's email when clicked.

// 19. Fetch posts from https://jsonplaceholder.typicode.com/posts.
// Add a button that displays the first 10 posts.

// 20. Fetch users from https://jsonplaceholder.typicode.com/users.
// Handle loading and errors and display each user's name, email and city.

function Task1() {
  return <div></div>;
}

export default Task1;
