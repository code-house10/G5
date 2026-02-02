"use client";
import { useEffect } from 'react';

export default function Preloader() {
    useEffect(() => {
        // Hide preloader after page loads
        const handleLoad = () => {
            const preloader = document.getElementById('preloader');
            if (preloader) {
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    preloader.style.visibility = 'hidden';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                    }, 500);
                }, 1000);
            }
        };

        if (document.readyState === 'complete') {
            handleLoad();
        } else {
            window.addEventListener('load', handleLoad);
            return () => window.removeEventListener('load', handleLoad);
        }
    }, []);

    return (
        <div id="preloader">
            <div id="ctn-preloader" className="ctn-preloader">
                <div className="animation-preloader">
                    <div className="spinner"></div>
                    <div className="txt-loading">
                        <span data-text-preloader="ك" className="letters-loading">ك</span>
                        <span data-text-preloader="ا" className="letters-loading">ا</span>
                        <span data-text-preloader="ر" className="letters-loading">ر</span>
                        <span data-text-preloader="ج" className="letters-loading">ج</span>
                        <span data-text-preloader="و" className="letters-loading">و</span>
                        <span data-text-preloader="ن" className="letters-loading">ن</span>
                    </div>
                </div>
                <div className="loader">
                    <div className="row">
                        <div className="col-3 loader-section section-left"><div className="bg"></div></div>
                        <div className="col-3 loader-section section-left"><div className="bg"></div></div>
                        <div className="col-3 loader-section section-right"><div className="bg"></div></div>
                        <div className="col-3 loader-section section-right"><div className="bg"></div></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
