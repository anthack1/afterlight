import { useState, useEffect } from 'react';
import './Countdown.css';

export default function Countdown({ targetDate }) {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    function calculateTimeLeft() {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }

        return timeLeft;
    }

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    return (
        <div className="countdown-container">
            {Object.keys(timeLeft).length > 0 ? (
                Object.entries(timeLeft).map(([label, value]) => (
                    <div key={label} className="countdown-segment">
                        <span className="countdown-value">{String(value).padStart(2, '0')}</span>
                        <span className="countdown-label">{label}</span>
                    </div>
                ))
            ) : (
                <span>EVENT IN PROGRESS</span>
            )}
        </div>
    );
}
