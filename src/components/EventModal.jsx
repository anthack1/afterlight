import { useEffect } from 'react';
import './EventModal.css';

export default function EventModal({ event, onClose }) {
    if (!event) return null;

    // Prevent background scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>&times;</button>
                <h3 className="modal-title">{event.name}</h3>
                <span className="modal-date">{event.date}</span>

                <form className="modal-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="email" placeholder="ENTER EMAIL FOR RSVP" className="modal-input" required />
                    <button type="submit" className="modal-submit">CONFIRM RSVP</button>
                </form>
            </div>
        </div>
    );
}
