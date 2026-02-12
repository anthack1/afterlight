import './Glossary.css';

const concepts = [
    {
        term: 'Minimal',
        definition: 'Eliminiamo il superfluo per lasciare spazio alle sensazioni. Un approccio essenziale che definisce ogni nostra scelta visiva e sonora.'
    },
    {
        term: 'Fluid',
        definition: 'L’energia che scorre senza interruzioni. Dal passaggio tra i brani al modo in cui viviamo la notte, tutto segue un ritmo continuo.'
    },
    {
        term: 'Darkness',
        definition: 'Non è assenza di luce, ma il palcoscenico dove nascono le connessioni più autentiche. Il nero è la nostra tela, l’Afterlight è il nostro colore.'
    }
];

export default function Glossary() {
    return (
        <section className="glossary-section" id="glossary">
            <div className="glossary-container">
                <h2 className="glossary-title">Il Nostro Glossario</h2>
                <div className="glossary-grid">
                    {concepts.map((concept, index) => (
                        <div key={index} className="glossary-item">
                            <h3 className="glossary-term">{concept.term}</h3>
                            <p className="glossary-definition">{concept.definition}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
