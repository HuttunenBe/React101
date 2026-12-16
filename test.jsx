// 1. Create a component that displays a heading and paragraph.

function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Welcome</p>
    </div>
  );
}

// 2. Create a component that displays your name using a variable.

function App() {
  const name = "Beniitta";

  return <p>{name}</p>;
}

// 3. Create a component that includes another component.

function App() {
  return <Child />;
}

function Child() {
  return <p>Hello</p>;
}

// 4. Create a component that receives a name through props.

function App() {
  return <Child name="Anna" />;
}

function Child({ name }) {
  return <p>{name}</p>;
}

// 5. Create a reusable Card component that displays content using children.

function App() {
  return (
    <div>
      <Child product="apple" />
      <Child product="Mango" />
    </div>
  );
}

function Child({ product }) {
  return (
    <div>
      <Card>
        <ul>
          <li>{product}</li>
        </ul>
      </Card>
    </div>
  );
}

//6. Create a counter with an increment button.

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}></button>
    </div>
  );
}

// 7. Create a counter with increase, decrease and reset buttons.

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}></button>
      <button onClick={() => setCount(count - 1)}></button>
      <button onClick={() => setCount(0)}></button>
    </div>
  );
}

// 8. Create a button that shows or hides text.

function App() {
  const [visibility, setVisibility] = useState(true);

  return (
    <div>
      <button onClick={() => setVisibility(visibility ? false : true)}></button>
      {visibility && <p>Hello</p>}
    </div>
  );
}

// 9. Create a button that changes the background colour.

function App() {
  const [color, setColor] = useState("white");

  return (
    <div style={{ backgroundColor: color }}>
      <button onClick={() => setBackground("blue")}></button>
    </div>
  );
}

// 10. Create a button that changes its text when clicked.

function App() {
  const [text, setText] = useState("Hello");

  return (
    <div>
      <button onClick={() => setText("Bye")}>{text}</button>
    </div>
  );
}

// 11. Display an array of names using map().

function App() {
  const names = ["John", "Pekka"];

  return (
    <div>
      {names.map(() => (
        <p>{name}</p>
      ))}
    </div>
  );
}

// 12. Display only users older than 18 using filter().

// 13. Create a component that displays different messages depending on a condition.

// 14. Create a simple todo list where users can add items.

// 15. Create a search filter for a list of names.

// 16. Create an input field that displays what the user types.

// 17. Create a form with name and email fields. Display the submitted values.

// 18. Create a password field with a show/hide password button.

// 19. Fetch users from an API and display their names.

// 20. Create a loading message while fetching API data.


  useEffect(() => {
    fetch("sdfgfhgj")
      .then((response) => response.json)
      .then((data) => setUsers(data));
  });

