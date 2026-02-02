"use client";
import Link from 'next/link';
import Slider from 'react-slick';

export default function Services() {
    const settings = {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        autoplay: true,
        speed: 1000,
        rtl: true,
        responsive: [
            {
                breakpoint: 992,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 1 }
            }
        ]
    };

    const services = [
        {
            icon: "/assets/img/icon/ca-ser-2.2.svg",
            title: "تجميع الشحنات",
            desc: "تضمن خدمات الشحن لدينا نقلاً دولياً سلساً، بينما تسهل خدمات الجمارك الإجراءات."
        },
        {
            icon: "/assets/img/icon/ca-ser-2.3.svg",
            title: "حلول التخزين",
            desc: "نقدم حلول تخزين متكاملة تضمن الحفاظ على بضائعك في أفضل الظروف."
        },
        {
            icon: "/assets/img/icon/ca-ser-2.1.svg",
            title: "إدارة المخزون",
            desc: "نقدم حلولاً متقدمة لإدارة المخزون تضمن الكفاءة والدقة في العمليات."
        },
        {
            icon: "/assets/img/icon/ca-ser-2.1.svg",
            title: "الشحن الدولي",
            desc: "نوفر خدمات شحن دولية موثوقة تصل إلى جميع أنحاء العالم."
        }
    ];

    return (
        <section className="ca-service-2 off-wh pt-100 pb-70">
            <div className="container">
                <div className="row">
                    <div className="col-lg-3 mb-30 order-lg-2">
                        <div className="ca-service-content-2 ca-sec-content-2" data-aos="fade-up" data-aos-duration="800">
                            <h5 className="ca-section-subtitle subtitle-bg-4 p-relative theme-color-2">خدماتنا</h5>
                            <h2 className="ca-about-title theme-black-2 fnw-600 pt-16 ca-text-cap">
                                حلول شاملة لسلسلة التوريد
                            </h2>
                            <p className="pt-16 pb-32">
                                نقدم مجموعة شاملة من خدمات النقل واللوجستيات المصممة لتبسيط سلسلة التوريد الخاصة بك.
                            </p>
                        </div>
                        <div className="ca-service-2-btn" data-aos="fade-right" data-aos-duration="800">
                            <Link href="/service" className="ca-btn-primary-22">
                                تعرف أكثر<span><i className="fa-solid fa-arrow-right"></i></span>
                            </Link>
                        </div>
                    </div>
                    <div className="col-lg-9 mb-30 order-lg-1">
                        <div className="ca-service-bg" data-aos="fade-left" data-aos-duration="1000">
                            <img className="w-100" src="/assets/img/service/ca-service-bg-2.1.png" alt="" />
                        </div>
                        <div className="ca-service-slier-2" data-aos="zoom-out-down" data-aos-duration="800">
                            <Slider {...settings}>
                                {services.map((service, index) => (
                                    <div key={index} className="ca-servic-2">
                                        <div className="ca-servic-2-ic mb-24">
                                            <span><img src={service.icon} alt="" /></span>
                                        </div>
                                        <div className="ca-servic-2-content">
                                            <h3 className="ca-servic-2-title pb-16">{service.title}</h3>
                                        </div>
                                        <div className="ca-service-2-desc">
                                            <p>{service.desc}</p>
                                            <a href="#" className="seread-more">
                                                اقرأ المزيد <span><i className="fa-solid fa-angle-right"></i></span>
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
