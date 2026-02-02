"use client";
import React, { useState, useEffect, useRef } from 'react';
import Slider from 'react-slick';
import Link from 'next/link';

export default function Hero() {
    const [nav1, setNav1] = useState<Slider | null>(null);
    const [nav2, setNav2] = useState<Slider | null>(null);
    const sliderRef1 = useRef<Slider>(null);
    const sliderRef2 = useRef<Slider>(null);

    useEffect(() => {
        setNav1(sliderRef1.current);
        setNav2(sliderRef2.current);
    }, []);

    const sliderSettings = {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        fade: true,
        autoplay: true,
        speed: 3000,
        asNavFor: nav2 ? nav2 : undefined,
        rtl: true,
    };

    const thumbSettings = {
        slidesToShow: 3,
        slidesToScroll: 1,
        asNavFor: nav1 ? nav1 : undefined,
        dots: false,
        centerMode: true,
        focusOnSelect: true,
        vertical: true,
        arrows: false,
        verticalSwiping: true,
        autoplay: true,
        speed: 3000,
        rtl: true,
    };

    const slides = [
        {
            bg: "/assets/img/slider/ca-slider-2.2.png",
            thumb: "/assets/img/slider/sm-slider-thumb-2.2.png",
        },
        {
            bg: "/assets/img/slider/ca-slider-2.3.png",
            thumb: "/assets/img/slider/sm-slider-thumb-2.3.png",
        },
        {
            bg: "/assets/img/slider/ca-slider-2.2.png",
            thumb: "/assets/img/slider/sm-slider-thumb-2.2.png",
        },
        {
            bg: "/assets/img/slider/ca-slider-2.3.png",
            thumb: "/assets/img/slider/sm-slider-thumb-2.3.png",
        },
    ];

    return (
        <div className="slider-section-wrapper p-relative">
            <div className="slider-for slider-2-img">
                <Slider ref={sliderRef1} {...sliderSettings}>
                    {slides.map((slide, index) => (
                        <div key={index}>
                            <div
                                className="slider-text slider-2 p-relative z-index-1 pt-208 pb-70 fix"
                                style={{ backgroundImage: `url(${slide.bg})` }}
                            >
                                <div className="ca-slider-2-shape p-absolute shape-2-slider">
                                    <img src="/assets/img/shape/slider-shape-2.1.png" alt="" />
                                </div>
                                <div className="ca-slider-2-shape p-absolute shape-1-slider">
                                    <img src="/assets/img/shape/slider-shape-2.2.png" alt="" />
                                </div>
                                <div className="ca-slider-2-shape p-absolute shape-3-slider">
                                    <img src="/assets/img/shape/ca-black-shpae-2.png" alt="" />
                                </div>

                                <div className="container">
                                    <div className="row">
                                        <div className="col-lg-6 col-md-8 mb-30">
                                            <div className="ca-slider-content-2 p-relative">
                                                <h5 className="ca-section-subtitle subtitle-bg-5 text-white theme-color-2">
                                                    كارجون - النقل والخدمات اللوجستية
                                                </h5>
                                                <h1 className="ca-slider-heading text-white pt-20 pb-20 ca-text-cap">
                                                    حلول نقل سلسة لعملك
                                                </h1>
                                                <p className="pb-32 slider-sub-content">
                                                    سواء كنت تتعامل مع شحنات دولية معقدة أو تحتاج إلى توصيلات محلية مبسطة، نحن شريكك الموثوق في النقل واللوجستيات.
                                                </p>

                                                <div className="ca-slider-2-btn d-flex mb-60">
                                                    <div className="ca-slider-btn-2">
                                                        <Link href="/contact" className="ca-btn-primary-22 mr-16">
                                                            احصل على عرض مجاني
                                                            <span><i className="fa-solid fa-arrow-right"></i></span>
                                                        </Link>
                                                    </div>
                                                    <div className="ca-slider-2-video">
                                                        <a
                                                            href="https://www.youtube.com/watch?v=x-RUZeNbqL4"
                                                            className="video-play-button-2 popup-video"
                                                            aria-label="شاهد الفيديو"
                                                        >
                                                            <span></span>
                                                        </a>
                                                        <div className="ca-slider-video-text-2">
                                                            <a href="https://www.youtube.com/watch?v=x-RUZeNbqL4" className="popup-video">
                                                                كيف نعمل
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="ca-slider-team">
                                                    <h3 className="slider-team-title text-white mb-20">
                                                        فريقنا جاهز دائماً من أجلك
                                                    </h3>
                                                    <div className="ca-slider-2-team">
                                                        <div className="ca-slider-team-img">
                                                            <img src="/assets/img/shape/team-shape-2.1.png" alt="" />
                                                        </div>
                                                        <div className="ca-slider-team-review">
                                                            <span><i className="fa fa-star"></i></span>
                                                            <span><i className="fa fa-star"></i></span>
                                                            <span><i className="fa fa-star"></i></span>
                                                            <span><i className="fa fa-star"></i></span>
                                                            <span><i className="fa fa-star"></i></span>
                                                            <span className="re-heading">5.0</span>
                                                            <p className="review-text">246k تقييم</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>

            <div className="slider-nav sm-slider-img d-none d-md-block">
                <Slider ref={sliderRef2} {...thumbSettings}>
                    {slides.map((slide, index) => (
                        <div key={index}>
                            <img src={slide.thumb} alt={`الشريحة ${index + 1}`} />
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
}
