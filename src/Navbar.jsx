import "./Navbar.css";
import logo from "./assets/logo.png";
import useravatar from "./assets/useravatar.png";
import Navbar from "./Navbar";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="left">
        <img src={logo} alt="Logo" className="logo" />
      </div>

      <div className="center">
        <h2>SalesSavvy</h2>
      </div>

      <div className="right">
        <img src={useravatar} alt="User" className="avatar" />
      </div>
    </nav>
  );
}

export default Navbar;