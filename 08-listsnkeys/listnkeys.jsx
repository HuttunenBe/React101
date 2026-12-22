// 1. Create an array of three names and display them using map().

function App() {
  const names = ["Anna", "Erika", "Mika"];

  return (
    <div>
      {names.map((name) => (
        <p>{name}</p>
      ))}
    </div>
  );
}

// 2. Create an array of five numbers and display them inside paragraph elements.

function App() {
  const array = [1, 3, 5, 6, 8];

  return (
    <div>
      {array.map((num) => (
        <p>{num}</p>
      ))}
    </div>
  );
}

// 3. Create an array of three fruits and display them inside li elements.

function App() {
  const array = ["banana", "apple", "mango"];

  return (
    <div>
      {array.map((fruit) => (
        <p>{fruit}</p>
      ))}
    </div>
  );
}

// 4. Display a list of names using map() and give each element a unique key.

function App() {
  const names = ["John", "Pekka"];

  return (
    <div>
      {names.map((name) => (
        <p key={index}>{name}</p>
      ))}
    </div>
  );
}

// 5. Create an array of five cities and display them as a list.

function App() {
  const array = ["Tokyo", "Oslo", "Madrid"];

  return (
    <div>
      {array.map((name) => (
        <p>{(array.key = { name })}</p>
      ))}
    </div>
  );
}

// 6. Create an array of objects containing three names and ages and display both values.

function App() {
  const array = [
    { name: "John", age: 12 },
    { name: "Peter", age: 12 },
    { name: "Anna", age: 22 },
  ];

  return (
    <div>
      {array.map(({ name, age }) => (
        <p key={name}>
          Name {name}Age{age}
        </p>
      ))}
    </div>
  );
}

// 7. Create an array of five products and display their names and prices.

function App() {
  const products = [
    { name: "Laptop", price: 800 },
    { name: "Phone", price: 500 },
    { name: "Headphones", price: 80 },
    { name: "Keyboard", price: 45 },
    { name: "Mouse", price: 25 },
  ];
  return (
    <div>
      {products.map(({ name, price }) => (
        <p key={index}>
          {name} and {price}
        </p>
      ))}
    </div>
  );
}

// 8. Create an array of objects containing three users with id and name properties and display their names.

function App() {
  const users = [
    { id: 1, name: "John" },
    { id: 2, name: "Anna" },
    { id: 3, name: "Peter" },
  ];
  return (
    <div>
      {users.map(({ id, name }) => (
        <p key={id}>
          {name} and {id}
        </p>
      ))}
    </div>
  );
}

// 9. Use the id property as the key when displaying a list of users.

function App() {
  const users = [
    { id: 1, name: "Johanna" },
    { id: 2, name: "Pia" },
  ];

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

// 10. Create an array of five programming languages and display them inside a list.

function App() {
  const languages = ["Java", "Typescript", "PHP"];

  return (
    <div>
      <ul>
        {languages.map((language, index) => (
          <li key={index}>{language}</li>
        ))}
      </ul>{" "}
    </div>
  );
}

// 11. Create an array of objects containing three events with id, name and location properties and display their information.

function App() {
  const events = [
    { id: 1, name: "halloween", location: "Helsinki" },
    { id: 2, name: "halloween", location: "Helsinki" },
    { id: 3, name: "halloween", location: "Helsinki" },
  ];

  return (
    <div>
      {events.map(({ id, name, location }) => (
        <p key={id}>
          {name}
          {location}
        </p>
      ))}
    </div>
  );
}

// 12. Create an array of three objects containing name and completed properties and display their information.

function App() {
  const tasks = [
    { id: 1, name: "Learn React", completed: true },
    { id: 2, name: "Practice JavaScript", completed: false },
    { id: 3, name: "Build a project", completed: true },
  ];

  return (
    <div>
      {tasks.map(({ id, name, completed }) => (
        <p key={id}>
          {name}
          {completed}
        </p>
      ))}
    </div>
  );
}

// 13. Display a list of products with their names and prices using map().

function App() {
  const products = [
    {
      name: "apple",
      price: 2,
    },
    {
      name: "carrot",
      price: 2,
    },
  ];

  return (
    <div>
      {products.map((product, index) => (
        <p key={index}>
          {product.name}
          {product.price}
        </p>
      ))}
    </div>
  );
}

// 14. Create a list of users and display their names and email addresses.

function App() {
  const users = [
    {
      name: "Anna",
      email: "saoskps",
    },
    {
      name: "Hanna",
      email: "sddsdsdsf",
    },
  ];

  return (
    <div>
      {users.map((users, index) => (
        <p key={index}>
          {users.name} - {users.email}
        </p>
      ))}
    </div>
  );
}

// 15. Create an array of objects containing products with id, name and price and display each product inside a separate div.

// 16. Create an array of tasks and display each task with a checkbox.

// 17. Create a list of users and display "No users found" if the array is empty.

// 18. Create an array of products and display their names and prices with a unique key for each product.

// 19. Create a list of events containing id, title, date and location and display all event information.

// 20. Create a component that displays a list of products with their names, prices and categories using map() and unique keys.

// 21. Create a list of users and explain why each item needs a unique key.

// 22. Create a list of users with unique IDs and use their IDs as keys instead of array indexes.

// 23. Create an array of products and use filter() to display only products costing less than 50.

// 24. Create a search input that filters a list of names based on what the user types.

// 25. Create a list of tasks stored in state and add a new task using an input and button.

// 26. Create a list of tasks stored in state and add a delete button to each task that removes it from the list.
