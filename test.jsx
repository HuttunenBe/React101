// 1. Create a component that displays a heading and paragraph.

function Appp() {
  return (
    <div>
      <header>this is header</header>
      <p>text here</p>
    </div>
  );
}

// 2. Create a component that displays your name using a variable.

function App() {
  const name = "Beniitta";

  return <p>My name is {name}</p>;
}

// 3. Create a component that includes another component.

function AlertButton() {
  function alerting() {
    return alert("Hello");
  }

  return <button onClick={alerting}></button>;
}

function App() {
  return <AlertButton />;
}

// 4. Create a component that receives a name through props.

function App() {
  return (
    <div>
      <Greeting name="Beniitta" />
    </div>
  );
}

function Greeting({ name }) {
  return (
    <div>
      <p>Name {name}</p>
    </div>
  );
}

// 5. Create a reusable Card component that displays content using children.

function Card({ name, price }) {
  return (
    <div>
      <p>{name}</p>
      <p>{price}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Card name="Banana" price={12} />
      <Card name="Apple" price={5} />
    </div>
  );
}

//6. Create a counter with an increment button.

function Calculator() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}></button>;
}

function App() {
  return <Calculator />;
}

// 7. Create a counter with increase, decrease and reset buttons.

// 8. Create a button that shows or hides text.

function Hide() {
  const [showText, setShowText] = useState(false);

  return (
    <div>
      <button onClick={() => setCount(!showText)}>wiggle me</button>
      {showText && <p>This is text</p>}
    </div>
  );
}

// 9. Create a button that changes the background colour.

// 10. Create a button that changes its text when clicked.

// 11. Display an array of names using map().

// 12. Display only users older than 18 using filter().

// 13. Create a component that displays different messages depending on a condition.

// 14. Create a simple todo list where users can add items.

// 15. Create a search filter for a list of names.

// 16. Create an input field that displays what the user types.

// 17. Create a form with name and email fields. Display the submitted values.

function App() {
    
}

// 18. Create a password field with a show/hide password button.

function App() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter password"
      ></input>
      <button onClick={() => setShowPassword(!showPassword)}>
        {showPassword ? "show" : "hide"}
      </button>
    </div>
  );
}

// 19. Fetch users from an API and display their names.

useEffect(() => {}, []);

import { useEffect, useState } from "react"; // import useState to store data and useEffect to run code after rendering

function App() {
  // define component named React
  const [error, setError] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // I use useffect because I want to fetch the users when the component first loads
    async function fetchUsers() {
      // add async function so the code doesn't have to wait for it to be ready
      try {
        // I use try ctach block
        const response = await fetch("ssfsfsf"); // fetch to send request to API

        if (!response.ok) {
          throw new Error("something went wrong"); //Check if the request was succesfull if not throw an wrror
        }

        const data = await response.json(); // Convert response from JSON to Javascript

        setUsers(data); // Saving users into state with setUsers which renders the updated list
      } catch (error) {
        setError(error.message); // In case something goes wrong during request
      }
    }

    fetchUsers(); // Call the function to start fetching users
  }, []);

  return (
    <div>
      {error && <p>{error}</p>}

      {users.map((user) => (
        <p key={index}>{user.name}</p>
      ))}
    </div>
  );
} // depedence array

// 20. Create a loading message while fetching API data.
