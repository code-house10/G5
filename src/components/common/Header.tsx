"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Header() {
    const [isSticky, setIsSticky] = useState(false);
    const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <header className={`header-2 stiky ${isSticky ? 'sticky-active' : ''}`}>
                <div className="container ca-header-bg-2">
                    <div className="row align-items-center">
                        <div className="col-lg-3 col-md-6 col-6 order-lg-3">
                            <div className="ca-logo">
                                <Link href="/"><img src="/assets/img/logo/ca-logo2.1.png" alt="شعار كارجون" /></Link>
                            </div>
                        </div>
                        <div className="col-lg-6 d-none d-lg-block order-lg-2">
                            <div className="ca-main-menu-2">
                                <nav className="ca-mobile-menu-active-2">
                                    <ul>
                                        <li>
                                            <Link href="#">الرئيسية <span><i className="fa-solid fa-angle-down"></i></span></Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/">الرئيسية 01</Link></li>
                                                <li><Link href="/index-02">الرئيسية 02</Link></li>
                                                <li><Link href="/index-03">الرئيسية 03</Link></li>
                                                <li><Link href="/index-04">الرئيسية 04</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link href="/about">من نحن</Link></li>
                                        <li>
                                            <Link href="#">الخدمات <span><i className="fa-solid fa-angle-down"></i></span></Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/service">الخدمات</Link></li>
                                                <li><Link href="/service-left">الخدمات - يسار</Link></li>
                                                <li><Link href="/service-right">الخدمات - يمين</Link></li>
                                                <li><Link href="/service-single">تفاصيل الخدمة</Link></li>
                                            </ul>
                                        </li>
                                        <li>
                                            <Link href="#">الصفحات <span><i className="fa-solid fa-angle-down"></i></span></Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/team">الفريق</Link></li>
                                                <li><Link href="/testimonial">آراء العملاء</Link></li>
                                                <li><Link href="/faq">الأسئلة الشائعة</Link></li>
                                                <li><Link href="/pricing">خطط التسعير</Link></li>
                                                <li><Link href="/contact">اتصل بنا</Link></li>
                                                <li><Link href="/404">404</Link></li>
                                            </ul>
                                        </li>
                                        <li>
                                            <Link href="#">المشاريع <span><i className="fa-solid fa-angle-down"></i></span></Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/projects">المشاريع</Link></li>
                                                <li><Link href="/project-left">المشاريع - يسار</Link></li>
                                                <li><Link href="/project-right">المشاريع - يمين</Link></li>
                                                <li><Link href="/project-single">تفاصيل المشروع</Link></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-6 order-lg-1">
                            <div className="ca-btn-header text-end d-none d-lg-block">
                                <Link href="/contact" className="ca-btn-primary-22">
                                    احصل على عرض مجاني <span><i className="fa-solid fa-arrow-right"></i></span>
                                </Link>
                            </div>
                            <div className="ca-header-action-item d-lg-none text-end">
                                <button type="button" className="ca-offcanvas-toogle" onClick={() => setIsOffcanvasOpen(true)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="16" viewBox="0 0 30 16">
                                        <rect x="10" width="20" height="2" fill="currentColor"></rect>
                                        <rect x="5" y="7" width="25" height="2" fill="currentColor"></rect>
                                        <rect x="10" y="14" width="20" height="2" fill="currentColor"></rect>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Offcanvas Menu */}
            <div className={`ca-offcanvas w-bg ${isOffcanvasOpen ? 'opened' : ''}`}>
                <div className="ca-offcanvas-wrapper">
                    <div className="ca-offcanvas-header d-flex justify-content-between align-items-center mb-40">
                        <div className="ca-offcanvas-logo">
                            <Link href="/"><img src="/assets/img/logo/ca-logo2.2.png" alt="" /></Link>
                        </div>
                        <div className="ca-offcanvas-close">
                            <button className="ca-offcanvas-close-toggle" onClick={() => setIsOffcanvasOpen(false)}>
                                <i className="fal fa-times"></i>
                            </button>
                        </div>
                    </div>
                    <div className="ca-offcanvas-menu-2 mb-40">
                        <nav></nav>
                    </div>
                    <div className="ca-offcanvas-contact mb-40">
                        <Link href="/contact" className="ca-btn-primary ca-btn-primary-2 theme-bg-2 text-white">
                            احصل على عرض<span><i className="fa-solid fa-arrow-right"></i></span>
                        </Link>
                    </div>
                    <div className="ca-offcanvas-contact-info mb-40">
                        <h3 className="ca-offcanvas-sm-title">معلومات الاتصال</h3>
                        <div className="ca-sm-single-item-4 mb-20">
                            <div className="icon"><span><i className="fa-solid fa-location-dot"></i></span></div>
                            <div className="ca-sm-single-item-4-content">
                                <p><a href="#">شارع 55، المربع 2، الطابق 3<br />ملبورن، أستراليا</a></p>
                            </div>
                        </div>
                        <div className="ca-sm-single-item-4 mb-20">
                            <div className="icon"><span><i className="fa-solid fa-phone"></i></span></div>
                            <div className="ca-sm-single-item-4-content">
                                <p><a href="tel:+0221234568806">+022 (123) 456 88 06</a></p>
                            </div>
                        </div>
                        <div className="ca-sm-single-item-4 mb-20">
                            <div className="icon"><span><i className="fa-solid fa-envelope"></i></span></div>
                            <div className="ca-sm-single-item-4-content">
                                <p><a href="mailto:infocargon@gmail.com">infocargon@gmail.com</a></p>
                            </div>
                        </div>
                    </div>
                    <div className="ca-offcanvas-social mb-40">
                        <h3 className="ca-offcanvas-sm-title">تابعنا</h3>
                        <div className="ca-footer-social ca-footer-social-2">
                            <ul>
                                <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
                                <li><a href="#"><i className="fa-brands fa-facebook-f"></i></a></li>
                                <li><a href="#"><i className="fa-brands fa-linkedin-in"></i></a></li>
                                <li><a href="#"><i className="fa-brands fa-x-twitter"></i></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`ca-offcanvas-overlay ${isOffcanvasOpen ? 'opened' : ''}`} onClick={() => setIsOffcanvasOpen(false)}></div>
        </>
    );
}
