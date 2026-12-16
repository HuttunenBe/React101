// 1. Create a component that displays a heading and paragraph.

function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Paragraph</p>
    </div>
  );
}

// 2. Create a component that displays your name using a variable.

function App() {
  const name = "Beniitta";

  return <p>{name}</p>;
}

// 3. Create a component that includes another component.

function Greeting() {
  return <h2>Welcome</h2>;
}

function App() {
  return <Greeting />;
}

// 4. Create a component that receives a name through props.

function Greeting() {
  return <h1>Hello {props.name}</h1>;
}

function App() {
  return <Greeting name="Anna" />;
}

// 5. Create a reusable Card component that displays content using children.

function Card({ children }) {
  return (
    <div>
      <p>{props.name}</p>
      <p>{props.age}</p>
    </div>
  );
}

//6. Create a counter with an increment button.

import { useState } from "react";

function App() {
  const [count, setCount] = useEffect(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Plus</button>
    </div>
  );
}

// 7. Create a counter with increase, decrease and reset buttons.

import { useState } from "react";

function App() {
  const [count, setCount] = useEffect(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>plus</button>
      <button onClick={() => setCount(count - 1)}>minus</button>
      <button onClick={() => setCount(0)}>reset</button>
    </div>
  );
}

// 8. Create a button that shows or hides text.

import { useState } from "react";

function App() {
  const [text, setText] = useState("Hello");

  return (
    <div>
      <button onClick={() => setText("Welcome")}>{text}</button>
    </div>
  );
}

// 9. Create a button that changes the background colour.

import { useState } from "react";

function App() {
  const [color, setColor] = useState("white");

  return (
    <div>
      <div style={{ backgroundColor: color }}></div>
      <button onClick={() => setColor("blue")}>Change color</button>
    </div>
  );
}

// 10. Create a button that changes its text when clicked.

import { useState } from "react";

function App() {
  const [text, setText] = useState("hello");

  return (
    <div>
      <button onClick={() => setText("hello")}>{text}</button>
    </div>
  );
}

// 11. Display an array of names using map().

function App() {
  const names = ["anna", "markus"];

  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

// 12. Display only users older than 18 using filter().

// 13. Create a component that displays different messages depending on a condition.

function App() {
  const isLoggedIn = true;

  return <div>{isLoggedIn ? <h1>Welcome</h1> : <h1>Enter</h1>}</div>;
}

// 14. Create a simple todo list where users can add items.

// 15. Create a search filter for a list of names.

// 16. Create an input field that displays what the user types.

// 17. Create a form with name and email fields. Display the submitted values.

// 18. Create a password field with a show/hide password button.

// 19. Fetch users from an API and display their names.

// 20. Create a loading message while fetching API data.

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  });
}

function App() {
  const [user, setUser] = useState([]);

  useEffect(() => {
    // runs code after component renders
    fetch("adress") // sends request to api for data
      .then((response) => response.json()) // converts response into javasscript data
      .then((data) => setUser(data)); // saves the users to state
  }, []); // depedence array runs only once when the component first renders

  return (
    <div>
      {user.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div> // map to display data and user name.
  );
}
