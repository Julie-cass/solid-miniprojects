import { NavLink } from "react-router-dom";

export default function Navigation() {
  return (
    <nav>
      <ul>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/mini">Mini Projects</NavLink>
      </ul>
    </nav>
  );
}