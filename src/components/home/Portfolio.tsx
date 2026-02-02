import Link from 'next/link';

export default function Portfolio() {
    const projects = [
        {
            img: "/assets/img/portfolio/project-2.1.png",
            title: "تميز في التخليص الجمركي",
            desc: "استكشف دراسات حالتنا وإنجازاتنا لترى كيف قمنا بالتحول.",
            large: true
        },
        {
            img: "/assets/img/portfolio/ca-port2.2.png",
            title: "تميز في التخليص الجمركي",
            desc: "استكشف دراسات حالتنا لترى كيف قمنا بالتحول."
        },
        {
            img: "/assets/img/portfolio/ca-port2.3.png",
            title: "التميز الجمركي",
            desc: "استكشف دراسات حالتنا لترى كيف قمنا بالتحول."
        },
        {
            img: "/assets/img/portfolio/project-2.4.png",
            title: "تميز في التخليص الجمركي",
            desc: "استكشف دراسات حالتنا لترى كيف قمنا بالتحول."
        },
        {
            img: "/assets/img/portfolio/prject-2.5.png",
            title: "تميز في التخليص الجمركي",
            desc: "استكشف دراسات حالتنا لترى كيف قمنا بالتحول."
        }
    ];

    return (
        <section className="ca-portfilo-2 pt-100 pb-70">
            <div className="container">
                <div className="ca-portfolio-content-2 ca-sec-content-2 text-center mb-60" data-aos="fade-up" data-aos-duration="800">
                    <h5 className="ca-section-subtitle subtitle-bg-4 p-relative theme-color-2">مشاريعنا</h5>
                    <h2 className="ca-section-title theme-black-2 fnw-600 pt-16 ca-text-cap">
                        حلول مبتكرة على أرض الواقع
                    </h2>
                    <p className="pt-16">
                        نفتخر بتقديم حلول مخصصة تلبي الاحتياجات الفريدة لعملائنا عبر مختلف الصناعات. من الشحنات الدولية المعقدة.
                    </p>
                </div>
                <div className="row">
                    <div className="col-lg-4 mb-30">
                        <div className="ca-portfolio-2-item p-relative z-index-1 fix" data-aos="zoom-out" data-aos-duration="800">
                            <img className="w-100" src={projects[0].img} alt="" />
                            <div className="ca-portfolio-2-overlay-content p-absolute">
                                <Link href="/project-single" className="ca-port-2-icon">
                                    <span><img src="/assets/img/icon/arrow-2.1.svg" alt="" /></span>
                                </Link>
                                <div className="ca-port-2-desg">
                                    <p className="fnw-600 pt-24 pb-16">النقل 2024</p>
                                </div>
                                <div className="ca-port-2-content">
                                    <h4 className="ca-title fnw-600 text-white pb-16">
                                        <Link href="/project-single">{projects[0].title}</Link>
                                    </h4>
                                    <p>{projects[0].desc}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-8">
                        <div className="row">
                            {projects.slice(1).map((project, index) => (
                                <div key={index} className={`col-lg-${index < 2 ? (index === 0 ? '7' : '5') : '6'} col-md-6 mb-30`}>
                                    <div
                                        className="ca-portfolio-2-item item-1-img p-relative z-index-1 fix"
                                        data-aos="zoom-out-down"
                                        data-aos-duration={1000 + index * 200}
                                    >
                                        <img className="w-100" src={project.img} alt="" />
                                        <div className="ca-portfolio-2-overlay-content pitem2 p-absolute">
                                            <Link href="/project-single" className="ca-port-2-icon">
                                                <span><img src="/assets/img/icon/arrow-2.1.svg" alt="" /></span>
                                            </Link>
                                            <div className="ca-port-2-desg">
                                                <p className="fnw-600 pt-24 pb-16">النقل 2024</p>
                                            </div>
                                            <div className="ca-port-2-content">
                                                <h4 className="ca-title fnw-600 text-white pb-16">
                                                    <Link href="/project-single">{project.title}</Link>
                                                </h4>
                                                <p>{project.desc}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
