import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import BookingModal from './BookingModal';
import './EventsList.css';

export default function EventsList() {
    const [bookingEvent, setBookingEvent] = useState(null);
    const [settings, setSettings] = useState({
        activeEvent: 'AFTERLIGHT NIGHT',
        ticketPrice: 15,
        isSoldOut: false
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
        <section className="events-section" id="events">
            <h2 className="events-title">PROSSIMO EVENTO</h2>

            <div className="single-event-container">
                <div className="event-info-side">
                    <span className="event-date">
                        {settings.eventDate ? new Date(settings.eventDate).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase() : 'PROSSIMAMENTE'}
                    </span>
                    <h1 className="event-main-name">{settings.activeEvent}</h1>



                    <div className="event-actions-wrapper">
                        {(() => {
                            const status = settings.eventStatus || (settings.isSoldOut ? 'sold-out' : 'open');

                            const buyBtn = (() => {
                                switch (status) {
                                    case 'sold-out':
                                        return <button className="buy-button sold-out" disabled>SOLD OUT</button>;
                                    case 'coming-soon':
                                        return <button className="buy-button coming-soon" disabled style={{ opacity: 0.7, cursor: 'not-allowed', background: '#e0c030', color: '#000' }}>PROSSIMAMENTE</button>;
                                    case 'open':
                                    default:
                                        return (
                                            <button className="buy-button" onClick={() => setBookingEvent({ name: settings.activeEvent })}>
                                                SCARICA IL TICKET
                                            </button>
                                        );
                                }
                            })();

                            return (
                                <>
                                    {buyBtn}
                                    {settings.location && (
                                        <a
                                            href={settings.locationUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.location)}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="directions-button"
                                        >
                                            {settings.location}
                                        </a>
                                    )}
                                </>
                            );
                        })()}
                    </div>
                </div>

                <div className="event-image-side">
                    {settings.posterUrl ? (
                        <img src={settings.posterUrl} alt="Locandina Evento" className="event-poster" />
                    ) : (
                        <div className="placeholder-poster">
                            <span className="placeholder-logo">AFTERLIGHT</span>
                        </div>
                    )}
                </div>
            </div>

            <BookingModal
                isOpen={!!bookingEvent}
                onClose={() => setBookingEvent(null)}
                eventName={settings.activeEvent}
                ticketPrice={settings.ticketPrice}
            />
        </section>
    );
}
