import { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './BookingModal.css';

export default function BookingModal({ isOpen, onClose, eventName, ticketPrice }) {
    const [step, setStep] = useState(1);
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({ name: '', quantity: 1 });

    if (!isOpen) return null; // ...

    const handleNext = async (e) => {
        // ... (unchanged)
        e.preventDefault();
        if (step === 1) {
            setIsSaving(true);
            try {
                // Save to Firestore
                await addDoc(collection(db, 'bookings'), {
                    name: formData.name,
                    quantity: Number(formData.quantity),
                    event: eventName,
                    status: 'pending',
                    createdAt: serverTimestamp()
                });
                setStep(2);
            } catch (error) {
                console.error("Error adding document: ", error);
                alert("Errore nella prenotazione. Riprova.");
            } finally {
                setIsSaving(false);
            }
        } else {
            // Final flow: Send to WhatsApp
            const message = `Ciao Afterlight! Vorrei prenotare ${formData.quantity} prevendita/e assicurata/e per "${eventName}". Nome: ${formData.name}.`;
            window.open(`https://wa.me/393342127404?text=${encodeURIComponent(message)}`, '_blank');
            onClose();
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>&times;</button>

                {step === 1 ? (
                    <form className="booking-form" onSubmit={handleNext}>
                        <h2 className="modal-title">Prevendita Assicurata</h2>
                        <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                            <p className="modal-subtitle" style={{ marginBottom: '0.2rem' }}>Evento: {eventName}</p>
                            <p className="modal-price" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                                Prezzo: <span style={{ color: 'white', fontWeight: 'bold' }}>€{ticketPrice}</span>
                            </p>
                        </div>

                        <div className="form-group">
                            <label>Nome Completo</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Es. Mario Rossi"
                            />
                        </div>

                        <div className="form-group">
                            <label>Quantità Biglietti</label>
                            <select
                                value={formData.quantity}
                                onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                            >
                                {[1, 2, 3, 4, 5, 10].map(n => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </div>

                        <button type="submit" className="booking-submit">Verifica Disponibilità</button>
                    </form>
                ) : (
                    <div className="booking-confirmation">
                        <div className="success-icon">✓</div>
                        <h2 className="modal-title">Posti Bloccati!</h2>
                        <p className="modal-desc">
                            Abbiamo riservato le tue prevendite. Completa ora l'acquisto via WhatsApp per ricevere il QR Code assicurato.
                        </p>
                        <button className="booking-submit safe" onClick={handleNext}>
                            Conferma Posti su WhatsApp
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
