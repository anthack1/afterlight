import './Ticker.css';

const announcements = [
    "PROSSIMO EVENTO: PASSINHO NIGHT - DATA DA SCOPRIRE",
    "BIGLIETTI IN VENDITA PROSSIMAMENTE",
    "ISCRIZIONI APERTE PER I MEMBRI",
    "AFTERLIGHT - SICILIA 2025",
    "SEGUICI SU @afterlight.exe"
];

export default function Ticker() {
    return (
        <div className="ticker-container">
            <div className="ticker-track">
                {announcements.map((text, i) => (
                    <span key={i} className="ticker-item">{text}</span>
                ))}
                {/* Duplicate for seamless loop */}
                {announcements.map((text, i) => (
                    <span key={`dup-${i}`} className="ticker-item">{text}</span>
                ))}
            </div>
        </div>
    );
}
