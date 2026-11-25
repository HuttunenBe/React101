//Export a component using export default.

function Footer() {
  return <p>Hello footer!</p>;
}

export default Footer;

//Export a component using a named export.

export function Header() {
  return <h1>Hello</h1>;
}

//Import two components into the same file.*/

import Footer from "./02-creating-components";
import Header from "./01-functional-components";
