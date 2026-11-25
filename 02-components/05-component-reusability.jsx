//Create a HomePage component containing Header and Footer.

function HomePage() {
  return (
    <div>
      <Header />
      <Footer />
    </div>
  );
}

//Create three reusable Button components.

export function Button() {
    return (
        <button>Click</button>
    )
}

import Button from "./Button"

function Buttons() {
  return (
    <div>
      <button />
      <button />
      <button />
    </div>
  );
}

//Create a ProductCard component and use it three times.

export function ProductCard() {
  return (
    <div>
      <h2>Product</h2>
      <p>Price</p>
    </div>
  );
}

import ProductCard from "./ProductCard";

function App() {
  return (
    <div>
      <ProductCard />
      <ProductCard />
      <ProductCard />
    </div>
  );
}

//Create a Layout component containing Navbar, MainContent and Footer.

function NavBar() {
    return (
        <nav>
            <ul>
                <li><a href="/">Home</a></li>
                  <li><a href="/about"></a>About</li>
            </ul>
        </nav>
    )
}

function MainContent() {
    return (
        <p>Main content</p>
    )
}

function Footer() {
    return (
        <footer>Footer</footer>
    )
}

function Layout() {
    return (
        <div>
            <NavBar />
            <MainContent />
            <Footer/>
        </div>
    )
}

//Create a small webpage using at least five reusable components.*/
