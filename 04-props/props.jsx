/*Create a User component that receives a name prop.*/

function User({ name }) {
  return <p>Hello, {name}!</p>;
}

function App() {
  return <User name="Anna" />;
}

//Pass your name to the User component.

function User({ name }) {
  return <p> name: {name}</p>;
}

function App() {
  return <User name="Beniitta" />;
}

//Pass an age prop to a component.

function Age({ age }) {
  return <p>age: {age}</p>;
}

function App() {
  return <Age age={20} />;
}

//Pass a favourite colour as a prop.

function User({ color }) {
  return <p>{color}</p>;
}

function App() {
  return <User color="pink" />;
}

function Color({ fav }) {
  return <p>favorite color {fav}</p>;
}

function App() {
  return <Color fav="yellow" />;
}

//Pass a number as a prop.

function Number({ number }) {
  return <p>Number {number}</p>;
}

function App() {
  return <Number number={20} />;
}

// Pass a boolean as a prop.

function Bool({ boolean }) {
  return <p>Value {boolean}</p>;
}

function App() {
  return <Bool boolean={true} />;
}

//Pass two different props to the same component.

function App() {
  return <User name="Larry" age={34} />;
}

function User({ name, age }) {
  return (
    <p>
      name: '{name}' age: {age}
    </p>
  );
}

//Create a Product component receiving a name and price.

function Product(name, price) {
  return (
    <p>
      name: {name} price: {price}
    </p>
  );
}

function App() {
  return <Product name={"banana"} price={1} />;
}

//Create a Profile component receiving name, age and occupation.

function Profile({ name, age, occupation }) {
  return (
    <p>
      {name}
      {age}
      {occupation}
    </p>
  );
}

function App() {
  return <Profile name="Anna" age={21} />;
}

//Display three User components with different props.

function User({ name, age }) {
  return;
  <div>
    <h2>Name: {name}</h2>
    <p>Age: {age}</p>
  </div>;
}

function App() {
  return (
    <div>
      <User name="Hanna" age={12} />
      <User name="Anastasia" age={39} />
      <User name="Dasha" age={33} />
    </div>
  );
}

//Destructure the name prop.

function User({ props }) {
  return;
  <div>
    <h2>Name: {props.name}</h2>
    <p>Age: {props.age}</p>
  </div>;
}

function App() {
  return (
    <div>
      <User props={{ name: "Hanna", age: 12 }} />
      <User props={{ name: "Hanna", age: 12 }} />
      <User props={{ name: "Hanna", age: 12 }} />
    </div>
  );
}

//Destructure multiple props.

function Product({ props }) {
  return (
    <div>
      <p>name {props.name}</p>
      <p>price {props.price}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Product props={{ name: "Banana", price: 20 }} />
      <Product props={{ name: "Mandarin", price: 10 }} />
    </div>
  );
}

// Use destructured props in JSX.

function Animals({ name, age }) {
  return (
    <div>
      <p>
        name: {name} age: {age}
      </p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Animals name="Zebra" age={10} />
      <Animals name="Bear" age={2} />
    </div>
  );
}

// Create a component with a default name.

function User({ name = "Guest" }) {
  return (
    <div>
      <p>Name: {name}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <User />
      <User name="Janina" />
    </div>
  );
}

// Create a component with a default price.

function Product({ price = 10 }) {
  return (
    <div>
      <p>Price: {price}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Product />
      <Product price={10} />
    </div>
  );
}

// Pass a button label as a prop.

function Button({ label }) {
  return <button>{label}</button>;
}

function App() {
  return (
    <div>
      <Button label="Click me" />
      <Button label="Click me not" />
    </div>
  );
}

// Pass a function as a prop.

// Child component

function Button({ handleClick }) {
  // reseives the function passed by parent
  return <button onClick={handleClick}>Click me</button>; // add onClick to button
}

// Parent component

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

function Calculator({ addNumbers }) {
  return <button onClick={addNumbers}>Add numbers</button>;
}

function App() {
  function addNumbers() {
    const result = 5 + 10;
    alert(result);
  }
  return <Calculator addNumbers={add} />;
}

// Use the children prop to display content inside a Card.

function Parent() {
  return (
    <Card>
      <h2>Hello</h2>
    </Card>
  );
}

// Create a reusable Card component with different content.

// Build a product listing with five products using props.*/

function Parent() {
  return (
    <div>
      <Product name="Apple" />
      <Product name="Onion" />
      <Product name="garlic" />
    </div>
  );
}

function Child({ name }) {
  return (
    <div>
      <p>{name}</p>
    </div>
  );
}

function App() {
  return <Product />;
}

function child({ name }) {
  return <p>{name}</p>;
}

// 21. Create a component that receives an object as a prop and displays its properties.

function User({ user }) {
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.age}</p>
    </div>
  );
}

function App() {
  const user = {
    name: 'Anna',
    age: 25
  }

  return <User user={user} />
}

// 22. Pass an array of names as a prop and display the names using map().

// 23. Pass an array of products as a prop and display their names and prices.

// 24. Create a Button component that receives a disabled boolean prop.

// 25. Create a component that receives a boolean prop and conditionally displays content.

// 26. Create a component that receives a function prop and calls it when a button is clicked.

// 27. Create a Card component that receives children and displays them inside a div.

// 28. Create a component that receives a title and children as props.

// 29. Create a reusable UserCard component and display three users with different information.

// 30. Create a reusable ProductCard component that receives name, price, image and description as props.




// 22. Create a Welcome component that receives a name as a prop.

function Welcome({name}) {
  return <p>{name}</p>
}

function App() {
  return <Welcome name = 'Anna'/>
  
}

// 23. Create a Greeting component that receives a message as a prop.

function Child ({message}) {
  return <p>{message}</p>
}

function App() {
  return (
    <Child message = 'Hello'/>
  )
}

// 24. Create a User component that receives a name and age as props.

// 25. Create a Product component that receives a product name as a prop.

// 26. Create a Price component that receives a number as a prop.

// 27. Create a Button component that receives text as a prop.

// 28. Create a Title component that receives a title as a prop.

// 29. Create a City component that receives a city name as a prop.

// 30. Create a Person component that receives a name and country as props.

// 31. Create a component that receives a number as a prop and displays it.

// 32. Create a component that receives a boolean prop and displays "Yes" or "No".

// 33. Create a component that receives a favouriteColour prop and displays it.

// 34. Create a component that receives a username prop and displays "Welcome, [username]".