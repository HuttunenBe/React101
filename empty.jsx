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

// 1. Create a component that displays a heading and paragraph.

// 2. Create a component that displays your name using a variable.

// 3. Create a component that includes another component.

// 4. Create a component that receives a name through props.

// 5. Create a reusable Card component that displays content using children.

//6. Create a counter with an increment button.

// 7. Create a counter with increase, decrease and reset buttons.

// 8. Create a button that shows or hides text.

// 9. Create a button that changes the background colour.

// 10. Create a button that changes its text when clicked.

// 11. Display an array of names using map().

// 12. Display only users older than 18 using filter().

// 13. Create a component that displays different messages depending on a condition.

// 14. Create a simple todo list where users can add items.

// 15. Create a search filter for a list of names.

// 16. Create an input field that displays what the user types.

// 17. Create a form with name and email fields. Display the submitted values.

// 18. Create a password field with a show/hide password button.

// 19. Fetch users from an API and display their names.

// 20. Create a loading message while fetching API data.








// 1. Create variables with the following types: string, number and boolean.

// 2. Create an array of names (strings) and an array of ages (numbers).

// 3. Create a function that takes two numbers and returns their sum. Define parameter and return types.

// 4. Create a function that takes a name and an optional age. Return a greeting with the name and age if provided.

// 5. Create a variable called userId that can be a string or a number. Give it a value.

// 6. Create a type called User with name (string), age (number) and email (string). Create a user object using this type.

// 7. Create an interface called Product with id (number), name (string) and price (number). Create a product object using this interface.

// 8. Create a type called User with name (string), email (string) and phone (optional string). Create two users, one with a phone number and one without.

// 9. Create a type called Status that only accepts "success", "error" or "loading". Create a variable using this type.

// 10. Create a function that accepts a string or number. Check the type using typeof. If it is a string, return it in uppercase. If it is a number, multiply it by 2.

// 11. Create an array of numbers. Use map() to multiply each number by 2. Use filter() to keep numbers greater than 10.

// 12. Create an interface called User with id (number), name (string) and age (number). Create an array of users. Use filter() to display users older than 18.

// 13. Create a type called Product with name (string) and price (number). Create a function that accepts a Product object and returns a message containing the product name and price.

// 14. Create a type called User with name (string). Create another type called Employee with jobTitle (string). Combine both types using &. Create an employee object.

// 15. Create an enum called Role with Admin, User and Guest. Create a variable with the Role type.

// 16. Create a tuple that contains a string for a name and a number for an age. Give the tuple some values.

// 17. Create a generic function called getFirstItem. It should accept an array and return the first item. Make sure it works with both strings and numbers.

// 18. Create a variable containing an unknown value. Use a type assertion to treat it as a string. Convert it to uppercase.

// 19. Create an interface called User for API data with id (number), name (string) and email (string). Fetch users from https://jsonplaceholder.typicode.com/users. Convert the response to User[] and display the users' names.

// 20. Create a React component called UserCard. Define an interface for its props with name (string), age (number) and email (optional string). Display the user's information.
