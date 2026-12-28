import { useState, useEffect, useRef } from "react";

// 1. useState: Create a counter with a button that increases the count by 1.
function Task1() {
  return <div></div>;
}

// 2. useState: Create a counter with buttons to increase and decrease the count.
function Task2() {
  return <div></div>;
}

// 3. useState: Create a button that shows and hides a paragraph.
function Task3() {
  const [paragraph, setParagraph] = useState(false);

  return (
    <div>
          <button onClick={() => setParagraph(paragraph ? false : true)}></button>
          <p>{paragraph ? "Hello" : ""}</p>
    </div>
    
  );
}

// 4. useState: Create an input that displays the current text inside a paragraph.
function Task4() {
    return <div>
      
        
  </div>;
}

// 5. useState: Create a password input that displays its current value inside a paragraph.
function Task5() {
  return <div></div>;
}

// 6. useState: Create a button that changes the background colour between red and blue.
function Task6() {
  return <div></div>;
}

// 7. useState: Create a button that changes the text between "ON" and "OFF".
function Task7() {
  return <div></div>;
}

// 8. useState: Create a list of names and a button that adds a new name to the list.
function Task8() {
  return <div></div>;
}

// 9. useState: Create a list of names with a button next to each name to delete it.
function Task9() {
  return <div></div>;
}

// 10. useState: Create an input and button that adds the input value to a todo list.
function Task10() {
  return <div></div>;
}

// 11. useState: Create a dropdown that displays the selected option inside a paragraph.
function Task11() {
  return <div></div>;
}

// 12. useState: Create a checkbox that displays "Checked" or "Not checked".
function Task12() {
  return <div></div>;
}

// 13. useState: Create a form with name and email inputs and display the values after submitting.
function Task13() {
  return <div></div>;
}

// 14. useEffect: Display "Hello World" in the console when the component first loads.
function Task14() {
  return <div></div>;
}

// 15. useEffect: Change the page title to "My React App" when the component first loads.
function Task15() {
  return <div></div>;
}

// 16. useEffect: Display a message in the console whenever a counter changes.
function Task16() {
  return <div></div>;
}

// 17. useEffect: Fetch users from https://jsonplaceholder.typicode.com/users and display their names.
function Task17() {
  return <div></div>;
}

// 18. useEffect: Fetch posts from https://jsonplaceholder.typicode.com/posts and display their titles.
function Task18() {
  return <div></div>;
}

// 19. useRef: Create an input and a button that focuses the input when clicked.
function Task19() {
  return <div></div>;
}

// 20. useRef: Create a counter that stores the previous count without causing an extra render.
function Task20() {
  return <div></div>;
}

export default Task1;
