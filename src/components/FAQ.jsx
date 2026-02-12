import { useState } from 'react';
import './FAQ.css';

const faqs = [
    {
        question: "C'è un dress code per le serate?",
        answer: "Puntiamo su un'estetica minimal e ricercata. Consigliamo un outfit total black o tonalità neutre che rispecchino l'animo Afterlight."
    },
    {
        question: "Qual è l'età minima per partecipare?",
        answer: "L'ingresso è riservato ai maggiori di 18 anni. È richiesto un documento d'identità originale all'ingresso."
    },
    {
        question: "Come posso assicurarmi un tavolo VIP?",
        answer: "Puoi contattarci direttamente su WhatsApp tramite la sezione Contatti per pacchetti personalizzati e aree riservate."
    },
    {
        question: "Dove trovo le foto della serata?",
        answer: "Le foto vengono caricate sul nostro profilo Instagram @afterlight.exe pochi giorni dopo l'evento."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section className="faq-section" id="faq">
            <div className="faq-container">
                <h2 className="faq-title">Informazioni Utili</h2>
                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`faq-item ${openIndex === index ? 'open' : ''}`}
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        >
                            <div className="faq-question">
                                <span>{faq.question}</span>
                                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
                            </div>
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
