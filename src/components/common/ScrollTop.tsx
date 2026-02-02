"use client";
import { useEffect, useState } from 'react';

export default function ScrollTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            id="topBtn2"
            onClick={scrollToTop}
            style={{ display: isVisible ? 'block' : 'none' }}
        >
            <i className="fa-solid fa-arrow-up"></i>
        </button>
    );
}
