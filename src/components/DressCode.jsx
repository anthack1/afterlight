import './DressCode.css';

const dressCodeItems = [
    {
        title: 'Minimalism',
        desc: 'Linee pulite, assenza di loghi invasivi.',
        tag: '#essenziale'
    },
    {
        title: 'Total Black',
        desc: 'L’uniforme di Afterlight. Eleganza sotterranea.',
        tag: '#oscurità'
    },
    {
        title: 'Industrial',
        desc: 'Texture materiche, pelle, metallo e mesh.',
        tag: '#materico'
    }
];

export default function DressCode() {
    return (
        <section className="dress-code-section" id="dress-code">
            <div className="dress-code-container">
                <h2 className="dress-code-title">Dress Code Virtuale</h2>
                <div className="dress-code-grid">
                    {dressCodeItems.map((item, index) => (
                        <div key={index} className="dress-card">
                            <div className="dress-icon"></div>
                            <h3 className="dress-card-title">{item.title}</h3>
                            <p className="dress-card-desc">{item.desc}</p>
                            <span className="dress-tag">{item.tag}</span>
                        </div>
                    ))}
                </div>
                <div className="dress-note">
                    * La ricerca estetica è parte integrante dell'esperienza Afterlight.
                </div>
            </div>
        </section>
    );
}
