import { Link } from 'react-router-dom';
import '../assets/Navbar.css';

export default function Navbar(){
   return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/">Udemy</Link>
      </div>
      <div className="navbar-center">
        <input type="text" placeholder="Search for anything" />
      </div>
      <div className="navbar-right">
        <Link to="/plans">Plans & Pricing</Link>
        <Link to="/business">Udemy Business</Link>
        <Link to="/teach">Teach on Udemy</Link>
        <Link to="/login"><button>Log In</button></Link>
        <Link to="/signup"><button>Sign Up</button></Link>
      </div>
    </nav>
  );
}
