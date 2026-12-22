// 1. Create a variable called isLoggedIn and display "Welcome" or "Please log in" using a ternary operator.

function App() {
  const isLoggedIn = true;

  return <div>{isLoggedIn ? <h1>Welcome</h1> : <h1>Please log in</h1>}</div>;
}

export default App;

// 2. Create a variable called isLoading and display "Loading..." or "Content loaded" using a ternary operator.

function App() {
  const isLoading = true;

  return <div>{isLoading ? <h1>Loading...</h1> : <h1>Content loaded</h1>}</div>;
}

// 3. Create a variable called hasError and display an error message only when it is true using &&.

function App() {
  const hasError = true;

  return <div>{hasError && <p>Something went wrong</p>}</div>;
}

// 4. Create a variable called isVisible and display a paragraph only when it is true.

function App() {
  const isVisible = true;

  return <div>{isVisible && <p>Something here</p>}</div>;
}

// 5. Create a variable called age and display "Adult" or "Minor" depending on the age.

function App() {
  const age = 25;

  return <div>{age >= 18 ? <h1>Adult</h1> : <h1>Child</h1>}</div>;
}

// 6. Create a variable called score and display "Passed" or "Failed" depending on the score.

function App() {
    const score = 75

    return (
        <div>
            {score > 50 ? <p>Passed</p> : <p>Failed</p>}
        </div>
    )
}







// 7. Create a variable called isOnline and display "Online" or "Offline".

function App() {
    const isOnline = true;

    return (
        <div>
            {isOnline ? <p>Online</p> : <p>Offline</p>}
        </div>
    )
}

// 8. Create a variable called username and display "Welcome, [username]" or "Please enter your name" if it is empty.

function App() {
    const username = 'admin' 

    return (
        <div>
            {username ? <p>Welcome {username}</p>: <p>Please enter username</p>}
        </div>
    )
}



// 9. Create a button that toggles between displaying "Show message" and "Hide message" using state.

function App() {
    const [message, setMessage] = useState(false)
   
    return (
        <div>
           {}
        </div>
    )
}


// 10. Create a button that shows or hides a paragraph when clicked.

function App() {
    const [click, setClick] = useState(false) 


    return (
        <div>
            <button onClick={() => setClick(!click)}></button>
            <p>{click ? 'Hello' : ''}</p>
        </div>
    )
}

// 11. Create a button that displays "Logged in" or "Logged out" depending on a boolean state.

function App() {
    const [logged, setLogged] = useState(false)

    return (
        <div>
            <button>{logged ? 'Logged in' : 'Logged out'}</button>
        </div>
    )
}

// 12. Create a variable called items and display "Your cart is empty" if the array has no items.

const items = []

const empty = items.length ===  0 ? '' : 'Your cart is empty' 

// 13. Create a variable called temperature and display "Cold", "Warm" or "Hot" depending on its value.

const temperature = 20
const temperatureCheck = temperature < 15 ? 'cold' : temperature < 25 ? 'warm' : 'hot'









// 14. Create a variable called password and display "Password is too short" if it contains fewer than 8 characters.

const password = 'Hello'
const passwordCheck = password.length < 8 ? 'Password too short' : ''

// 15. Create a button that displays an error message when clicked and hides it when clicked again.


function App() {

    const [click, setClick] = useState(false)

    return (
        <div>
            <button onClick={() => setClick(!click)}></button>
            <p>{click ? 'error' : ''}</p>
        </div>
    )
}

// 16. Create a loading state that displays "Loading..." and then displays "Data loaded" when a button is clicked.

// 17. Create a variable called userRole and display different messages for "admin", "user" and other roles.

// 18. Create a counter that displays "Maximum reached" when the counter reaches 10.

// 19. Create a component that displays a success message when a form is submitted and hides it before submission.

// 20. Create a component that displays different content for loading, error, empty and successful data states.

// 21. Use an if statement inside a component to return different messages depending on whether a user is logged in.

// 22. Use an early return to display "Loading..." when isLoading is true.

// 23. Create a component that displays "Excellent", "Good", "Passed" or "Failed" depending on a score using multiple conditions.

// 24. Create a list of products and conditionally display only products that are available.
