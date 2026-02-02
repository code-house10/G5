import Link from 'next/link';

export default function About() {
    return (
        <section className="ca-about-2 pt-100 pb-70">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 mb-30 order-lg-2">
                        <div className="ca-about-content-2 ca-sec-content-2 mb-40" data-aos="fade-down" data-aos-duration="800">
                            <h5 className="ca-section-subtitle subtitle-bg-4 p-relative theme-color-2">لماذا تختارنا</h5>
                            <h2 className="ca-about-title theme-black-2 fnw-600 pt-16 ca-text-cap">
                                تعرف على الفريق: خبراء في إدارة اللوجستيات
                            </h2>
                            <p className="pt-16">
                                نفتخر بقدرتنا على الوصول العالمي والخبرة المحلية، مما يسمح لنا بتقديم خدمات مخصصة تلبي الاحتياجات الفريدة لكل عميل. في كارجون، نحن لا ننقل البضائع فقط؛ نحن ندفع النجاح ونخلق الفرص.
                            </p>
                        </div>
                        <div className="row">
                            <div className="col-lg-6 col-md-6">
                                <div className="ca-choose-item p-relative" data-aos="fade-up" data-aos-duration="1000">
                                    <h4 className="ca-title fnw-600 theme-black-2 pb-16">حلول التخزين</h4>
                                    <p>مع سنوات من الخبرة في الصناعة والتزامنا بالابتكار، أصبحنا رواداً في المجال.</p>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6">
                                <div className="ca-choose-item p-relative" data-aos="fade-up" data-aos-duration="1200">
                                    <h4 className="ca-title fnw-600 theme-black-2 pb-16">إدارة سلسلة التوريد</h4>
                                    <p>يعمل فريقنا المتخصص بلا كلل لضمان نقل بضائعك بأمان.</p>
                                </div>
                            </div>
                        </div>
                        <div className="ca-about-2-btn d-flex align-items-center" data-aos="fade-right" data-aos-duration="1400">
                            <Link href="/contact" className="ca-btn-primary-22">
                                تعرف أكثر<span><i className="fa-solid fa-arrow-right"></i></span>
                            </Link>
                            <div className="ca-about-2-contact d-flex align-items-center">
                                <div className="ca-about-2-icon">
                                    <img src="/assets/img/icon/about-2.svg" alt="" />
                                </div>
                                <div className="ca-about-2-content">
                                    <p>اتصل بنا الآن</p>
                                    <a href="tel:1234567890" className="ca-about-2-num">123-456-7890</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 mb-30 order-lg-1">
                        <div className="ca-about-2-img p-relative z-index-1">
                            <img data-aos="fade-left" data-aos-duration="800" src="/assets/img/about/about-2.1.png" alt="" />
                            <div className="ca-about-2-overlay p-absolute" data-aos="fade-left" data-aos-duration="1000">
                                <img src="/assets/img/about/about-2.2.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
