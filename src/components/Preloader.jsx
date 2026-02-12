import { useState, useEffect } from 'react';
import './Preloader.css';
import logo from '../assets/preloader-logo.png';

export default function Preloader({ onComplete }) {
    const [isLeaving, setIsLeaving] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLeaving(true);
            setTimeout(onComplete, 1000); // Wait for transition after fade
        }, 2200);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className={`preloader ${isLeaving ? 'leaving' : ''}`}>
            <div className="preloader-content">
                <img src={logo} alt="A" className="preloader-logo" />
                <div className="preloader-line"></div>
                <span className="preloader-text">AFTERLIGHT</span>
            </div>
        </div>
    );
}
