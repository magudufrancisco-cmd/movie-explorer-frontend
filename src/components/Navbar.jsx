import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#111" }}>
      <Link to="/" style={{ color: "white", marginRight: "10px" }}>Home</Link>
      <Link to="/login" style={{ color: "white", marginRight: "10px" }}>Login</Link>
      <Link to="/signup" style={{ color: "white" }}>Signup</Link>
    </nav>
  );
}

export default Navbar;