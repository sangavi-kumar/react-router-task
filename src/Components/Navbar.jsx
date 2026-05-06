import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "50px", padding: "10px",backgroundColor:'lightgrey'}}>
      <Link to="/" style={{textDecoration:'none',color:'grey'}}>Home</Link>
      <Link to="/about" style={{textDecoration:'none',color:'grey'}}>About</Link>
      <Link to="/projects" style={{textDecoration:'none',color:'grey'}}>Projects</Link>
      <Link to="/contact" style={{textDecoration:'none',color:'grey'}}>Contact</Link>
    </nav>
  );
}

export default Navbar;