import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={{ padding: "10px", background: "#eee" }}>
            <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
            <Link to="/quiz" style={{ marginRight: "10px" }}>Quiz</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/about" style={{ textDecoration: "none", color: "#333", fontWeight: "600" }}>About</Link>
        </nav>
    );
};

export default Navbar;