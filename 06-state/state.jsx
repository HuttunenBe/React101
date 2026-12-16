// 1. Import useState from React.

import { useState } from "react";

// 2. Create a state variable called message with the initial value "Hello".

function App() {
  const [message, setMessage] = useState("Hello");

  return <h1>{message}</h1>;
}

// 3. Display a state variable inside an h1 element.

function App() {
  const [display, setDisplay] = useState("Hi");

  return <h1>{display}</h1>;
}

// 4. Create a counter state with an initial value of 0.

function App() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}></button>;
}

// 5. Create a button that increases the counter by 1.

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onCLick={() => setCount(count + 1)}></button>
    </div>
  );
}

// 6. Create a button that decreases the counter by 1.


function App() {
    
}




// 7. Create a button that resets the counter to 0.

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}></button>
      <button onClick={() => setCount(count - 1)}></button>
    </div>
  );
}

// 8. Create two buttons that increase and decrease the counter.

// 9. Create a state variable called name with your name as the initial value.

// 10. Create an input that updates the name state when the user types.

// 11. Display the current name state inside a paragraph.

// 12. Create a state variable called email with an empty string as the initial value.

// 13. Create a button that changes a message from "Hello" to "Goodbye".

// 14. Create a boolean state variable called isVisible with an initial value of true.

// 15. Create a button that toggles the isVisible state.

// 16. Create a state variable called color with "red" as the initial value.

// 17. Create three buttons that change the color state to red, blue and green.

// 18. Create a state variable called likes with an initial value of 0 and a button that increases it.

// 19. Create a button that adds 5 to a counter when clicked.

// 20. Create a counter with increase, decrease and reset buttons and display the current value.

// 21. Create a counter that uses a functional state update to increase its value by 1.

// 22. Create a component with separate state variables for name, age and email.

// 23. Create a state variable containing an object with name and age properties and display both values.

// 24. Create an input that updates the name property of an object stored in state.

// 25. Create an array of three names in state and display them using map().

// 26. Create a button that adds a new name to an array stored in state.

// 27. Create a button that removes a name from an array stored in state using filter().

// 28. Create two buttons that update the same state variable.

// 29. Create a counter that increases by 3 using a functional state update.

// 30. Create an object state containing name, age and email and update only the email property.

// 31. Create an array of objects in state and display the objects using map().

// 32. Create a button that updates the name property of an object stored in state without changing the other properties.

// 33. Create a button that adds a new product object to an array stored in state.

// 34. Create a button that updates the price of a product inside an array stored in state.

// 35. Create a button that removes a product from an array stored in state using its id.

// 36. Create a component with two independent counters and separate increase buttons.
