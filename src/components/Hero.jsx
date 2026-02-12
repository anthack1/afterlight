import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import Countdown from './Countdown';
import './Hero.css';

export default function Hero() {
    const [settings, setSettings] = useState({
        activeEvent: 'AFTERLIGHT',
        displayMode: 'upcoming', // 'upcoming' | 'countdown'
        eventDate: null
    });

    useEffect(() => {
        const unsubscribe = onSnapshot(doc(db, 'settings', 'event'), (doc) => {
            if (doc.exists()) {
                setSettings(doc.data());
            }
        });
        return () => unsubscribe();
    }, []);

    return (
        <section className="hero">
            <div className="hero-logo-container" style={{ flexDirection: 'column', userSelect: 'none', WebkitUserSelect: 'none' }}>
                <h1 className="hero-title">AFTERLIGHT</h1>
                <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ letterSpacing: '0.3em', opacity: 0.8, fontSize: '1rem', textTransform: 'uppercase' }}>
                        {settings.activeEvent}
                    </span>

                    {settings.displayMode === 'countdown' && settings.eventDate ? (
                        <div style={{ transform: 'scale(0.8)', marginTop: '0.5rem' }}>
                            <Countdown targetDate={settings.eventDate} />
                        </div>
                    ) : (
                        <span style={{ letterSpacing: '0.3em', opacity: 0.6, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                            - PROSSIMAMENTE -
                        </span>
                    )}
                </div>
            </div>
            <div className="scroll-indicator">
                Scorri
            </div>
        </section>
    );
}
