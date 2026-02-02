import Link from 'next/link';

export default function Blog() {
    const posts = [
        {
            img: "/assets/img/blog/ca-blog-2.1.png",
            title: "تعظيم الكفاءة في إدارة سلسلة التوريد",
            desc: "من الذكاء الاصطناعي والأتمتة إلى ممارسات الاستدامة، تعلم كيف تساهم هذه الابتكارات.",
            author: "هنري نيكولز",
            date: "05 مارس، 2024",
            large: false
        },
        {
            img: "/assets/img/blog/ca-blog-2.2.png",
            title: "كيف تُحدث التكنولوجيا ثورة في صناعة اللوجستيات",
            desc: "استكشف كيف تُحدث ابتكارات مثل إنترنت الأشياء والبلوكتشين وتحليلات البيانات الضخمة ثورة.",
            author: "هنري نيكولز",
            date: "05 مارس، 2024",
            large: false
        },
        {
            img: "/assets/img/blog/ca-blog-2.3.png",
            title: "إدارة المستودعات الفعالة: أفضل الممارسات والاستراتيجيات",
            desc: "احصل على رؤى حول استراتيجيات إدارة المستودعات الفعالة التي تزيد من المساحة، وتحسن الدقة، وتعزز الإنتاجية.",
            author: "هنري نيكولز",
            date: "05 مارس، 2024",
            large: true
        }
    ];

    return (
        <section className="ca-blog pt-100 pb-70">
            <div className="container">
                <div className="ca-blog-content ca-sec-content-2 text-center mb-60" data-aos="fade-up" data-aos-duration="800">
                    <h5 className="ca-section-subtitle subtitle-bg-4 p-relative theme-color-2">مدونتنا</h5>
                    <h2 className="ca-section-title theme-black-2 fnw-600 pt-16">خدمات نقل بضائع موثوقة</h2>
                    <p className="pt-16">
                        استكشف التحديات الفريدة للخدمات اللوجستية للتجارة الإلكترونية وكيفية التغلب عليها. اكتشف كيفية التعامل مع أحجام الطلبات العالية، وضمان التسليم السريع، وتقديم خدمة عملاء استثنائية.
                    </p>
                </div>
                <div className="row">
                    <div className="col-lg-6 col-md-6">
                        {posts.filter(p => !p.large).map((post, index) => (
                            <div
                                key={index}
                                className="ca-team-box ca-blog-box-2 cream-bg-2 br-7 fix p-relative z-index-1 d-flex mb-30"
                                data-aos="fade-right"
                                data-aos-duration={800 + index * 200}
                            >
                                <div className="ca-team-img ca-blogimg-2">
                                    <Link href="/blog-single"><img src={post.img} alt="" /></Link>
                                </div>
                                <div className="ca-blog-box-content ca-blog-box-content-2">
                                    <div className="ca-b-meta ca-b-meta-2">
                                        <a href="#" className="ca-blog-meta ca-blog-meta-2">
                                            <div className="ca-meta-icon"><span><img src="/assets/img/icon/ca-user2.1.svg" alt="" /></span></div>
                                            <div className="ca-meta-title ca-meta-title-2"><span>{post.author}</span></div>
                                        </a>
                                        <a href="#" className="ca-blog-meta ca-blog-meta-2">
                                            <div className="ca-meta-icon"><span><img src="/assets/img/icon/ca-calender2.1.svg" alt="" /></span></div>
                                            <div className="ca-meta-title ca-meta-title-2"><span>{post.date}</span></div>
                                        </a>
                                    </div>
                                    <h4 className="ca-blog-title fnw-600"><Link href="/blog-single">{post.title}</Link></h4>
                                    <p>{post.desc}</p>
                                    <div className="blog-rearmore">
                                        <Link href="/blog-single" className="read-more">
                                            اقرأ المزيد <span><i className="fa-solid fa-angle-right"></i></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="col-lg-6 col-md-6">
                        {posts.filter(p => p.large).map((post, index) => (
                            <div
                                key={index}
                                className="ca-team-box ca-blog-box-2 cream-bg-2 br-7 fix p-relative z-index-1 mb-30"
                                data-aos="fade-left"
                                data-aos-duration="1200"
                            >
                                <div className="ca-team-img ca-blogimg-2 ca-lar-img-2">
                                    <Link href="/blog-single"><img className="w-100" src={post.img} alt="" /></Link>
                                </div>
                                <div className="ca-blog-box-content ca-blog-box-content-2">
                                    <div className="ca-b-meta ca-b-meta-2">
                                        <a href="#" className="ca-blog-meta ca-blog-meta-2">
                                            <div className="ca-meta-icon"><span><img src="/assets/img/icon/ca-user2.1.svg" alt="" /></span></div>
                                            <div className="ca-meta-title ca-meta-title-2"><span>{post.author}</span></div>
                                        </a>
                                        <a href="#" className="ca-blog-meta ca-blog-meta-2">
                                            <div className="ca-meta-icon"><span><img src="/assets/img/icon/ca-calender2.1.svg" alt="" /></span></div>
                                            <div className="ca-meta-title ca-meta-title-2"><span>{post.date}</span></div>
                                        </a>
                                    </div>
                                    <h4 className="ca-blog-title fnw-600"><Link href="/blog-single">{post.title}</Link></h4>
                                    <p>{post.desc}</p>
                                    <div className="blog-rearmore">
                                        <Link href="/blog-single" className="read-more">
                                            اقرأ المزيد <span><i className="fa-solid fa-angle-right"></i></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
