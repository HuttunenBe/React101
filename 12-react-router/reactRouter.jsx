// 1. Create a Home page that displays "Welcome Home".

function Home() {
  return (
    <div>
      <h1>Home</h1>
    </div>
  );
}

// 2. Create an About page that displays "About Us".

function About() {
  return (
    <div>
      <h1>About Us</h1>
    </div>
  );
}

export default About;

// 3. Create a Contact page that displays "Contact Us".

function Contact() {
  return (
    <div>
      <h1>Contact Us</h1>
    </div>
  );
}

// 4. Set up React Router with a Home page at "/".

import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home() {
  return <h1>Welcome home</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

// 5. Add an "/about" route that displays the About page.

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/About" element={<About />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

// 6. Add a "/contact" route that displays the Contact page.

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/About" element={<About />}></Route>
        <Route path="/Contact" element={<Contact />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

// 7. Create a navigation menu with links to Home, About and Contact.

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
    return <h1>Welcome Home</h1>;
}

function About() {
    return <h1>About Us</h1>;
}

function Contact() {
    return <h1>Contact Us</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

// 8. Use Link to navigate from the Home page to the About page.

function Home() {
    return (
        <div>
            <h1>Welcome Home</h1>
            <Link to="/about">Go to About</Link>
        </div>
    );
}

// 9. Add a button to the Home page that navigates to the Contact page using useNavigate.

// 10. Create a NotFound page that displays "Page not found" for unknown URLs.

// 11. Create a Products page that displays a list of three products.

// 12. Create a ProductDetails page with a route called "/products/:id".

// 13. Use useParams to get the product ID from the URL and display it.

// 14. Create a Users page that displays three user names.

// 15. Create a UserDetails page with a route called "/users/:id".

// 16. Use useParams to get the user ID from the URL and display it.

// 17. Create a navigation link that takes the user back to the Home page.

// 18. Create a Dashboard page with a link to a Settings page.

// 19. Use useNavigate to navigate to the Home page when a button is clicked.

// 20. Create Home, About, Contact and NotFound pages and set up navigation between all of them.
