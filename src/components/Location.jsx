import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import './Location.css';

export default function Location() {
    const [settings, setSettings] = useState({
        activeEvent: 'AFTERLIGHT NIGHT',
        location: 'Location da definire'
    });

    useEffect(() => {
        const unsubscribe = onSnapshot(doc(db, 'settings', 'event'), (doc) => {
            if (doc.exists()) {
                setSettings(doc.data());
            }
        });
        return () => unsubscribe();
    }, []);

    if (!settings.location) return null; // Hide if no location set

    return (
        <section className="location-section" id="location">
            <div className="location-container">
                <div className="location-header">
                    <h2 className="location-title">La Location</h2>
                    <p className="location-tagline">Sicilia Coast</p>
                </div>

                <div className="location-grid" style={{ gridTemplateColumns: '1fr', maxWidth: '500px', margin: '0 auto' }}>
                    <div className="location-card active">
                        <div className="location-badge">Prossima Tappa</div>
                        <h3 className="venue-name">{settings.location}</h3>
                        <p className="event-ref">{settings.activeEvent}</p>
                        <p className="venue-address">Clicca per aprire la mappa</p>
                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.location)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="map-link"
                        >
                            Localizza su Maps
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
