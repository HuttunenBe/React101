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

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios.get("").then((response) => setTodos(response.data));
  }, []);

  return (
    <div>
      {todos.map((todo) => (
        <p key={todo.id}>{todo.title}</p>
      ))}
    </div>
  );
}

// 4. Fetch users from https://jsonplaceholder.typicode.com/users.
// Display the name and email of each user.

function App() {
  const [datas, setDatas] = useState([]);

  useEffect(() => {
    axios.get("").then((response) => setDatas(response.data));
  }, []);

  return (
    <div>
      {datas.map((details) => (
        <p key={details.id}>
          {details.name}
          {details.email}
        </p>
      ))}
    </div>
  );
}

// 5. Fetch posts from https://jsonplaceholder.typicode.com/posts.
// Display only the first 5 post titles.

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => setPosts(response.data));
  }, []);

  return (
    <div>
      {posts.slice(0, 5).map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  );
}

// 6. Fetch users from https://jsonplaceholder.typicode.com/users.
// Display the users inside a list using map().

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setUsers(response.data));
  }, []);

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>{user}</p>
      ))}
    </div>
  );
}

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

// 1. Send a POST request to create a new user.
// URL: https://jsonplaceholder.typicode.com/users
// Data: { name: "Anna", email: "anna@test.com" }

import axios from "axios";

async function addUser() {
  const response = await axios.post("api", {
    name: "Anna",
    email: "Anna@email.com",
  });

  console.log(response.data);
}

addUser();

// 2. Send a PUT request to update a user's name.
// URL: https://jsonplaceholder.typicode.com/users/1
// Data: { name: "John" }

async function update() {
  const response = await axios.put("api", {
    name: "John",
  });
  console.log(response.data);
}

update();

// 3. Send a DELETE request to delete user 1.
// URL: https://jsonplaceholder.typicode.com/users/1

async function deleted() {
  const response = await axios.delete(
    "https://jsonplaceholder.typicode.com/users/1",
    {},
  );
  console.log(response.status);
}
deleted();

// 4. Send a POST request to create a new post.
// URL: https://jsonplaceholder.typicode.com/posts
// Data: { title: "Hello", body: "My first post", userId: 1 }

async function create() {
  const response = await axios.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      title: "Hello",
      body: "My first post",
      userId: 1,
    },
  );
  console.log(response.data);
}

// 5. Send a GET request to retrieve one user.
// URL: https://jsonplaceholder.typicode.com/users/1

async function retrieve() {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/users/1",
    {},
  );
  console.log(response.data);
}

retrieve();

// 6. Send a POST request and display the response in the console.

async function display() {
  const response = await axios.post("", {
    title: "Hello",
    userId: 1,
  });
  console.log(response.data);
}

display()

// 7. Check if an API response was successful using response.status.



// 8. Use try/catch to handle an API request error.

// 9. Display "Success" if the API request works.
// Display "Something went wrong" if it fails.

// 10. Show a loading message while an API request is running.

// 11. Create a button that sends a POST request when clicked.

// 12. Create a form with name and email inputs.
// Send the values to an API using POST.

// 13. Create a delete button next to each user.
// Delete the user when clicked.

// 14. Create an edit button that updates a user's name using PUT.

// 15. Display a success message after submitting a form.

// 16. Disable a submit button while an API request is running.

// 17. Clear the form inputs after a successful POST request.

// 18. Display an error message if the API request fails.

// 19. Create a function called addUser that sends user data to an API.

// 20. Create a function called deleteUser that deletes a user by ID.
