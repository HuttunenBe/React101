
import { useState } from "react";

// 1. Create a button that logs "Button clicked" when clicked.
const Button1 = () => {
  const handleClick = () => {
    console.log("Button clicked");
  };
  return <button onClick={handleClick}>Button 1</button>;
};

const Button = () => {
    const handleClick = () => {
        console.log('Button clicked')
    }
    return <button onClick={handleClick}></button>
}

// 2. Create a button that logs your name.

function button() {
    function handleClick() {
        console.log('Beniitta')
    }
    return <button onClick={handleClick}>Click</button>
}


// 3. Create a button that displays an alert.

function button() {
    function handleClick() {
        alert('Hello')
    }
    return (
        <button onClick={handleClick}>Alert</button>
    )
}




// 4. Create a button that calls a separate function.

function App() {
    function alertClick() {
        alert('hello')
    }

    return (
        <div>
            <button onClick={alertClick}>Click me</button>
        </div>
    )
}


// 5. Create two buttons with different click handlers.

function App() {
    function handleClick1() {
        alert('Hello')
    }

    function handleClick2() {
        alert('Hello')
    }
    return (
        <div>
            <button onClick={handleClick1}></button>
            <button onClick={handleClick2}></button>
        </div>
    )
}


// 6. Create an input that logs its value when changed.

// 7. Create an input that displays its current value in the console.

function App() {
    
}

// 8. Create a text input that logs the entered email.

// 9. Create a select element that logs the selected option.

// 10. Create a checkbox that logs whether it is checked.

// 11. Create a form with an email input.

// 12. Prevent the default form submission behaviour.

// 13. Log the submitted email.

// 14. Create a form with name and email fields.

// 15. Create a submit button that calls a handler.

// 16. Create a function that accepts a name parameter and logs a greeting.

// 17. Pass a parameter to an event handler using an arrow function.

// 18. Create a button that receives a number and logs the number.

// 19. Create a button that changes a message when clicked. Use state for the message.

// 20. Create a form that collects name, email and age and logs all three when submitted.

// 21. Create a button that receives an event object and logs the event.

// 22. Create an input that uses event.target.value to retrieve its value.

// 23. Create a checkbox that uses event.target.checked to retrieve its checked state.

// 24. Create a button that changes its text when clicked.

// 25. Create a button that accepts an event handler through props.

// 26. Create a form that logs the submitted form data using FormData.

// 27. Create a button that passes two parameters to an event handler.

// 28. Create a button that uses onMouseEnter to display a message.

// 29. Create a button that uses onMouseLeave to hide a message.

// 30. Create an input that handles both onFocus and onBlur events.
