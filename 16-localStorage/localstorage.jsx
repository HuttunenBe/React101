import { useState, useEffect } from "react";

// 1. Save the text "Hello" to localStorage when a button is clicked.
function Task1() {
  return (
    <div>
      <button onClick={() => localStorage.setItem("message")}>Save</button>
    </div>
  );
}

// 2. Get the saved text "Hello" from localStorage and display it in a paragraph.
function Task2() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage(localStorage.getItem("message"));
  }, []);

  return (
    <div>
      <p>{message}</p>
    </div>
  );
}

// 3. Create a button that saves the number 10 to localStorage.
function Task3() {
  return (
    <div>
      <button onClick={() => localStorage.setItem("number", 10)}></button>
    </div>
  );
}

// 4. Get the saved number from localStorage and display it in a paragraph.
function Task4() {
  const [number, setNumber] = useState("");

  useEffect(() => {
    setNumber(localStorage.getItem("number"));
  }, []);

  return (
    <div>
      <p>{number}</p>
    </div>
  );
}

// 5. Create a button that removes the saved name from localStorage.
function Task5() {
  return <div></div>;
}

// 6. Create an input and button that saves the user's name to localStorage.
function Task6() {
  return <div></div>;
}

// 7. Get the saved name from localStorage when the component loads.
function Task7() {
  return <div></div>;
}

// 8. Create an input that saves the user's name to localStorage whenever they type.
function Task8() {
  return <div></div>;
}

// 9. Create a button that saves "Dark" as the theme in localStorage.
function Task9() {
  return <div></div>;
}

// 10. Get the saved theme from localStorage and display it in a paragraph.
function Task10() {
  return <div></div>;
}

// 11. Create a button that saves "Light" as the theme in localStorage.
function Task11() {
  return <div></div>;
}

// 12. Create a button that saves the number 1 to localStorage.
function Task12() {
  return <div></div>;
}

// 13. Create a button that changes a message to "Hello" and saves it to localStorage.
function Task13() {
  return <div></div>;
}

// 14. Get a saved message from localStorage and display it inside a paragraph.
function Task14() {
  return <div></div>;
}

// 15. Create a button that removes the saved theme from localStorage.
function Task15() {
  return <div></div>;
}

// 16. Create an input that saves an email address to localStorage when a button is clicked.
function Task16() {
  return <div></div>;
}

// 17. Get the saved email address from localStorage and display it.
function Task17() {
  return <div></div>;
}

// 18. Create a button that saves "true" to localStorage.
function Task18() {
  return <div></div>;
}

// 19. Get the saved value from localStorage and display it inside a paragraph.
function Task19() {
  return <div></div>;
}

// 20. Create two buttons. One saves "ON" to localStorage and the other saves "OFF".
function Task20() {
  return <div></div>;
}

export default Task1;

import { useState, useEffect } from "react";

// 1. useState + localStorage: Create an input where the user can enter their name.
// Save the name to localStorage when a button is clicked.

// 2. localStorage: Get the saved name from localStorage and display it inside a paragraph.

// 3. localStorage: Create an input that saves the name to localStorage whenever the user types.

// 4. localStorage: Create a button that removes the saved name from localStorage.

// 5. localStorage: Create a counter that saves the count to localStorage whenever it changes.

// 6. localStorage: Load the saved counter value from localStorage when the component first loads.

// 7. localStorage: Create a dark mode button and save the selected theme to localStorage.

// 8. localStorage: Remember whether a paragraph is visible or hidden after refreshing the page.

// 9. localStorage: Create a text input and save the text to localStorage when the user clicks Save.

// 10. localStorage: Create a button that clears all data from localStorage.

// 11. localStorage: Create a todo list and save the todos to localStorage.

// 12. localStorage: Load the saved todo list from localStorage when the component first loads.

// 13. localStorage: Create a todo list where users can add and delete todos.
// Save the updated list to localStorage.

// 14. localStorage: Create a list of favourite names and save them to localStorage.

// 15. localStorage: Create a button that adds a product to a favourites list.
// Save the favourites to localStorage.

// 16. localStorage: Create a shopping cart where users can add products.
// Save the cart to localStorage.

// 17. localStorage: Create a shopping cart where users can add and remove products.
// Keep the cart saved in localStorage.

// 18. localStorage: Create a form with name and email inputs.
// Save the form information to localStorage when submitted.

// 19. localStorage: Create a login form that remembers the user's name after refreshing the page.
// Do not save the password.

// 20. localStorage: Create a simple notes app where users can add and delete notes.
// Save all notes to localStorage so they remain after refreshing the page.

function Task1() {
  return <div></div>;
}
