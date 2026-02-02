"use client";
import Slider from 'react-slick';

export default function Testimonials() {
    const settings = {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        dots: true,
        autoplay: true,
        speed: 1000,
        rtl: true,
        responsive: [
            {
                breakpoint: 1200,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 1 }
            }
        ]
    };

    const testimonials = [
        {
            text: "رضا عملائنا هو حجر الأساس لنجاحنا. نفخر جداً بالتعليقات الإيجابية التي نتلقاها من الشركات عبر مختلف الصناعات.",
            name: "أحمد محمد",
            role: "عميل سعيد",
            img: "/assets/img/testimonial/testimonial-2.1.png"
        },
        {
            text: "خدمة ممتازة وفريق محترف. ساعدونا في تبسيط عمليات اللوجستيات الخاصة بنا بشكل كبير.",
            name: "خالد العلي",
            role: "مدير شركة",
            img: "/assets/img/testimonial/testimonial-2.1.png"
        },
        {
            text: "تعاملنا مع كارجون لأكثر من عامين والنتائج دائماً تفوق التوقعات. فريق متعاون وخدمة احترافية.",
            name: "فهد السالم",
            role: "رجل أعمال",
            img: "/assets/img/testimonial/testimonial-2.1.png"
        },
        {
            text: "شحناتنا الواردة والصادرة تتم بكفاءة عالية. كارجون هم الشريك المثالي في النقل واللوجستيات.",
            name: "سعد القحطاني",
            role: "عميل سعيد",
            img: "/assets/img/testimonial/testimonial-2.1.png"
        },
        {
            text: "أفضل شركة لوجستيات تعاملنا معها على الإطلاق. مواعيد دقيقة وخدمة عملاء ممتازة.",
            name: "ماجد العتيبي",
            role: "مدير مالي",
            img: "/assets/img/testimonial/testimonial-2.1.png"
        }
    ];

    return (
        <section className="ca-testimonial2 theme-black-bg-2 pt-100 pb-70">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="ca-testimonial-content ca-sec-content-2 mb-60" data-aos="fade-right" data-aos-duration="800">
                            <h5 className="ca-section-subtitle subtitle-bg-5 text-white p-relative theme-color-2">آراء العملاء</h5>
                            <h2 className="ca-about-title text-white fnw-600 pt-16 ca-text-cap">
                                شهادات من عملائنا المميزين
                            </h2>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="ca-about-desc mb-60" data-aos="fade-left" data-aos-duration="1000">
                            <p className="text-white">
                                رضا عملائنا هو حجر الأساس لنجاحنا في كارجون. نفخر جداً بالتعليقات الإيجابية التي نتلقاها من الشركات حول العالم التي تعتمد على خبرتنا.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="ca-testimonials">
                        <div className="ca-testimonial-2">
                            <Slider {...settings}>
                                {testimonials.map((testimonial, index) => (
                                    <div key={index} className="ca-testimonial-card">
                                        <div className="ca-test-2-icon">
                                            <span><img src="/assets/img/icon/ca-test-2-qu.svg" alt="" /></span>
                                        </div>
                                        <div className="ca-test-2-rating">
                                            <div className="ca-ratings">
                                                {[1, 2, 3, 4, 5].map(star => (
                                                    <span key={star}><i className="fa-solid fa-star"></i></span>
                                                ))}
                                            </div>
                                            <div className="ca-rating-num">
                                                <h4 className="ca-rating-title-2">(5) <span>تقييم</span></h4>
                                            </div>
                                        </div>
                                        <div className="ca-test-2-content">
                                            <p>&quot;{testimonial.text}&quot;</p>
                                        </div>
                                        <div className="ca-test-2-user">
                                            <div className="ca-test-2-user-img">
                                                <span><img src={testimonial.img} alt="" /></span>
                                            </div>
                                            <div className="ca-test-2-user-name">
                                                <h4 className="test-2-title">{testimonial.name}</h4>
                                                <span>{testimonial.role}</span>
                                            </div>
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
