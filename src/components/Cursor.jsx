import { useEffect, useRef } from 'react';
import './Cursor.css';

export default function Cursor() {
    const cursorRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        const onMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            const target = e.target;
            const isPointer = window.getComputedStyle(target).cursor === 'pointer';
            if (isPointer) {
                cursor.classList.add('pointer');
            } else {
                cursor.classList.remove('pointer');
            }
        };

        const animate = () => {
            // Smooth interpolation
            const lerp = 0.15;
            cursorX += (mouseX - cursorX) * lerp;
            cursorY += (mouseY - cursorY) * lerp;

            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;

            requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', onMouseMove);
        const animId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(animId);
        };
    }, []);

    return <div ref={cursorRef} className="cursor-follower" />;
}
