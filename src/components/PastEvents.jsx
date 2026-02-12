import './PastEvents.css';

const pastEvents = [
    { date: '06 FEBBRAIO 2026', name: 'CARNIVAL PARTY' },
    { date: '29 NOVEMBRE 2025', name: 'GOLDEN HOURS' },
];

export default function PastEvents() {
    return (
        <section className="past-events-section" id="past-events">
            <h2 className="past-events-title">Eventi Passati</h2>
            <div className="past-events-list">
                {pastEvents.map((event, index) => (
                    <div key={index} className="past-event-item">
                        <span className="past-event-name">{event.name}</span>
                        <span className="past-event-date">{event.date}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
