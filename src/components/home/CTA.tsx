import Link from 'next/link';

export default function CTA() {
    return (
        <div className="ca-cta-area-2 p-relative z-index-1 fix">
            <div className="cta-shape-2 c-shape-1 p-absolute">
                <img src="/assets/img/shape/cat-shape-2.1.png" alt="" />
            </div>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-12">
                        <div className="ca-cta-2 theme-black-bg-2 fix">
                            <div className="row">
                                <div className="col-lg-7 mb-30">
                                    <div className="ca-cta-content" data-aos="fade-up" data-aos-duration="800">
                                        <h2 className="ca-section-title cta-title-1 text-white fnw-700 pb-32 ca-text-cap">
                                            انضم إلينا اليوم ودعنا نساعدك في تنمية عملك.
                                        </h2>
                                        <div className="ca-btn-cta-2">
                                            <Link href="/contact" className="ca-btn-primary-22">
                                                ابدأ الآن<span><i className="fa-solid fa-arrow-right"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5 mb-30">
                                    <div className="cta-shape-2 c-shape-2 p-absolute" data-aos="fade-down" data-aos-duration="800">
                                        <img src="/assets/img/about/ca-cta-2.1.png" alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
