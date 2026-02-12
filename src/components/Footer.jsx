import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-links">
                <a href="https://www.instagram.com/afterlight.exe/" target="_blank" rel="noopener noreferrer" className="footer-link">Instagram</a>
                <a href="#contact" className="footer-link">Contatti</a>
            </div>
            <div className="footer-copy">
                &copy; {new Date().getFullYear()} AFTERLIGHT EVENTS. DAL 2025.
            </div>
        </footer>
    );
}
