function Button({ handleClick }) {
  // reseives the function passed by parent
  return <button onClick={handleClick}>Click me</button>; // add onClick to button
}

function App() {
  // Creates component called APP
  function sayHello() {
    alert("Hello"); // Alert function
  }

  return (
    <div>
      <Button handleClick={sayHello} /> // Child component we want to display
      Triggers sayHello Component
    </div>
  );
}

function Button({ handleClick }) {
  return <button onClick={handleClick}></button>;
}

function App() {
  function sayHello() {
    alert("Hello");
  }
  return <Button onClick={sayHello} />;
}

function Welcome() {
  return <h1>Welcome</h1>;
}

function Profile() {
  return (
    <div>
      <h2>Beniitta</h2>
      <p>Location: Lisbon</p>
    </div>
  );
}

function Header() {
  return (
    <header>
      <h1>My website</h1>
      <p>Welcome</p>
    </header>
  );
}

function Button({text}) {
  return <button>{text}</button>
}

<Button text='Click me' />


function Card({ children }) {
  return (
    <div></div>
  )
}

