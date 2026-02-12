import './Gallery.css';

const galleryItems = [
    { id: 1, color: '#2a2a2a', caption: 'Atmosphere' },
    { id: 2, color: '#333333', caption: 'Crowd' },
    { id: 3, color: '#1f1f1f', caption: 'Lights' },
    { id: 4, color: '#252525', caption: 'Sound' },
    { id: 5, color: '#1a1a1a', caption: 'Energy' },
];

export default function Gallery() {
    return (
        <section className="gallery-section">
            <div className="gallery-track">
                {galleryItems.map((item) => (
                    <div key={item.id} className="gallery-item" style={{ backgroundColor: item.color }}>
                        {/* Placeholder for images - using colored blocks for now */}
                        <div className="gallery-image" style={{ backgroundColor: item.color }}></div>
                        <div className="gallery-caption">{item.caption}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
