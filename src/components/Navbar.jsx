import './Navbar.css';
import navLogo from '../assets/nav-logo.png';

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-logo">
                <img src={navLogo} alt="Afterlight" style={{ height: '30px', width: 'auto' }} />
            </div>
            <div className="nav-links">
                <a href="#glossary" className="nav-item">Vision</a>
                <a href="#dress-code" className="nav-item">Style</a>
                <a href="#events" className="nav-item">Eventi</a>

                <a href="#faq" className="nav-item">FAQ</a>
                <a href="#contact" className="nav-item">Contatti</a>
            </div>
        </nav>
    );
}
