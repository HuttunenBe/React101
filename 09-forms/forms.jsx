// 1. Create a form with a name input.

function App() {
  return (
    <form>
      <label>
        Name:
        <input type="text" name="name" />
      </label>
    </form>
  );
}

// 2. Create a form with an email input.

function App() {
  return (
    <label>
      Email:
      <input type="email"></input>
    </label>
  );
}

// 3. Create a form with name and email inputs.

function App() {
  return (
    <div>
      <label>
        Name
        <input type="text" name="name"></input>
      </label>
      <label>
        <input type="email" name="email"></input>
      </label>
    </div>
  );
}

// 4. Create a form with name, email and password inputs.

function App() {
  return (
    <div>
      <label>
        Name
        <input type="text" name="name"></input>
      </label>
      <label>
        Email
        <input type="email" name="email"></input>
      </label>
      <label>
        Password
        <input type="password" name="password"></input>
      </label>
    </div>
  );
}

// 5. Create a state variable that stores the value of a name input.

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <label>
        Name
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></input>
      </label>
    </div>
  );
}

// 6. Create an email input that updates its state when the user types.

function App() {
  const [email, setEmail] = useState("");

  return (
    <div>
      <label>
        Email
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></input>
      </label>
    </div>
  );
}

// 7. Create a password input that displays its current value inside a paragraph.

function App() {
  const [password, setPassword] = useState("");

  return (
    <div>
      <label>
        Password
        <input
          type="password"
          name="password"
          value={password}
          onChange={() => setPassword(e.target.value)}
        />
        <p>{password} </p>
      </label>
    </div>
  );
}

// 8. Create a form with a submit button that logs the entered name.

function App() {
  const [name, setName] = useState(""
    
  )
}

// 9. Create a form with an email input and log the email when submitted.

// 10. Prevent the default form submission behaviour using preventDefault().

// 11. Create a form with name and email inputs and display their values in the console when submitted.

// 12. Create a controlled input using value and onChange.

// 13. Create a form with a select element containing three options and store the selected option in state.

// 14. Create a form with a checkbox and store its checked value in state.

// 15. Create a form with a textarea and display the entered text.

// 16. Create a form with name and email inputs and clear both fields after submission.

// 17. Create a form that displays an error message if the name input is empty when submitted.

// 18. Create a form that checks whether the email input contains an @ symbol before submission.

// 19. Create a form with name, email and password fields and display a success message after submission.

// 20. Create a registration form with name, email, password, age and a checkbox for accepting terms and conditions. Store all values in state, validate the inputs and display a success message after submission.

// 21. Create a form with name, email and age fields and store all values in one state object.

// 22. Create a form that uses the name attribute to identify which input is being updated.

// 23. Create a form with a checkbox and use checked to control its value.

// 24. Create a form that displays individual validation error messages next to the corresponding inputs.

// 25. Create a registration form that uses required, minLength and email validation.
