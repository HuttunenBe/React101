/*Return an h1 element from a component.*/

function Heading() {
  return <h1>Hello React!</h1>;
}

export default Heading;

/*Return a paragraph and heading inside one parent element.*/

function Content() {
  return (
    <div>
      <p>paragraph</p>
      <h1>headings</h1>
    </div>
  );
}

//Create a component containing a heading, paragraph and button.

function Content() {
  return (
    <div>
      <p>paragraph</p>
      <h1>headings</h1>
      <button>click</button>
    </div>
  );
}

//Use a self-closing image element.

function Content() {
  return (
    <div>
      <img src="" alt="" />
    </div>
  );
}

// Create a variable and display it inside JSX.

function App() {
  const name = "Anna";

  return <h1>Hello, {name}!</h1>;
}

//Display two variables inside the same paragraph.

function TwoVar() {
  const name = "John";
  const lastName = "Wick";

  return (
    <div>
      <p>
        Hello, {name} {lastName}
      </p>
    </div>
  );
}

//Display the result of 10 + 20 inside JSX.

function Result() {
  const num1 = 10;
  const num2 = 20;

  const sum = num1 + num2;

  return <p>{sum}</p>;
}

function Result() {
  return <p>{10 + 20}</p>;
}

//Display the result of a function call inside JSX.

function Display() {
  function call() {
    <p>Hello</p>;
  }
  return <p>{call()}</p>;
}

//Create a variable containing your favourite colour and display it.

function Fav() {
  const color = "purple";

  return <p>{color}</p>;
}

//Create a variable containing a price and display it with a euro symbol.

function Price() {
  const price = 10;

  return <p>{color}€</p>;
}

//Add a className attribute to a div.

function Div() {
  return <div classname="div"></div>;
}

//Add an image with src and alt attributes.

<img src="" alt="image"></img>;

//Create a link using the href attribute.

function Div() {
  return <a href=""></a>;
}

//Create a label using htmlFor.

function Div() {
  return <label htmlFor="label"></label>;
}

//Add an inline style using a JavaScript object.

function Div() {
  const styled = {
    color: "blue",
  };
  return <h1 style={styled}>Hello</h1>;
}

//Use a ternary operator to display a message.

function Div() {
  const isLoggedIn = true;

  return <p>{isLoggedIn === true ? "welcome" : "Sorry"}</p>;
}

//Use logical AND to display a message.

function App() {
  const isLoggedIn = true;
  const hasCoupon = true;

  return <p>{isLoggedIn === true && hasCoupon === true ? "Yes" : "no"}</p>;
}

//Return null when a condition is false.

function App() {
  const condition = false;

  return <p>{condition ? "true" : null}</p>;
}

//Return multiple elements using React fragments.

function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Hello</p>
      <p>Hello</p>
    </div>
  );
}

//Create a profile card using JSX expressions and attributes.*/

function App() {
  return (
    <div>
      <h1>Name: Anna</h1>
      <h2>Last name: Wick</h2>
      <p>Age: 20</p>
      <img src="" alt="profile" width={150}></img>
    </div>
  );
}

// 21. Return null from a component when a condition is false.

function App() {
  const condition = false;

  return <p>{condition ? "hello" : null}</p>;
}

// 22. Return multiple elements using React fragments.

function App() {
  return (
    <>
      <h1>Hello</h1>
      <p>Hello</p>
      <p>Hello</p>
    </>
  );
}

// 23. Create a component that returns an unordered list with three list items.

function List() {
  return (
    <ul>
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
    </ul>
  );
}

// 24. Display a JavaScript array of names inside JSX using map().

// 25. Display the result of a multiplication directly inside JSX.

function App() {
  const num1 = 10;
  const num2 = 20;

  return <p>{num1 * num2}</p>;
}

// 26. Call a function inside JSX that returns a greeting.

function App() {
  function greeting() {
    return "Hello";
  }
  return <h1>{greeting()}</h1>;
}

// 27. Use a template literal inside JSX to display a greeting with a name.

function App() {
  const name = "Anna";

  return <h>{name}</h>;
}

// 28. Add a title attribute to an HTML element.

function App() {
  return <h1 title="Welcome"></h1>;
}

// 29. Create a button with a disabled attribute.

function Button() {
  return <button disabled></button>;
}

// 30. Create a profile card using JSX expressions, variables and HTML attributes.

function Card() {
  const name = "Anna";
  const age = 34;

  return (
    <div>
      <h2 title="users">Users</h2>
      <p>{name}</p>
      <p>{age}</p>
      <button disabled={false}></button>
    </div>
  );
}

// 31. Create a component that returns different JSX elements using a condition.



// 32. Create a component that contains another component.

// 33. Create a component that returns a heading, paragraph and unordered list inside a fragment.

// 34. Create a component that displays the current year using a JavaScript expression.

// 35. Create a component that displays a price formatted with two decimal places.
