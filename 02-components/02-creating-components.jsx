/*Create a component called Footer that returns a paragraph.


*/

function Footer() {
  return <p>Hello footer!</p>;
}

export default Footer;

//Create a component called Navbar that returns three navigation links.

function NavBar() {
  return (
    <nav>
      <ul>
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}

//Create a component called Profile that displays your name.

function Profile() {
  return (
    <div>
      <h2>Beniitta</h2>
    </div>
  );
}

//Create a component called Button that returns a button.

function Button() {
  return (
    <div>
      <button>Button</button>
    </div>
  );
}

//Create a component called Card containing a heading and paragraph.

function Card() {
  return (
    <div>
      <h1>Hello</h1>
      <p>React</p>
    </div>
  );
}

//Create a component called UserProfile with an image and name.

function UserProfile() {
  return (
    <div>
      <img src="" alt="profile" />
      <p>name</p>
    </div>
  );
}

// Create a component called Product displaying a product name and price.

function Product() {
  return (
    <div>
      <h2>product name</h2>
      <p>price</p>
    </div>
  );
}

// Create a component called Welcome displaying a welcome message.

function Welcome() {
  return (
    <div>
      <p>Hello Message!</p>
    </div>
  );
}

// Create a component called ContactInfo displaying an email address.*/

function ContactInfo() {
  return (
    <div>
      <p>email address</p>
    </div>
  );
}
