import './Contact.css';

const founders = [
    {
        role: 'Fondatore',
        name: 'Antonino Algis Crisafulli',
        phone: '+39 334 212 7404',
        whatsapp: '393342127404',
        instagram: 'anto_crisa_'
    },
    {
        role: 'Co-Fondatore',
        name: 'Raffaele Avigliani',
        phone: '+39 379 181 2776',
        whatsapp: '393791812776',
        instagram: 'raffaeleaviglianii'
    }
];

export default function Contact() {
    return (
        <section className="contact-section" id="contact">
            <h2 className="contact-title">Contatti</h2>
            <div className="contact-grid">
                {founders.map((founder, index) => (
                    <div key={index} className="contact-card">
                        <span className="founder-label">{founder.role}</span>
                        <span className="founder-name">{founder.name}</span>
                        <a href={`tel:${founder.phone.replace(/\s/g, '')}`} className="founder-phone">
                            {founder.phone}
                        </a>

                        <div className="contact-links">
                            <a
                                href={`https://wa.me/${founder.whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-button whatsapp"
                            >
                                WhatsApp
                            </a>
                            {founder.instagram && (
                                <a
                                    href={`https://www.instagram.com/${founder.instagram}/`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-button instagram"
                                >
                                    Instagram
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
