import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="ca-ft-area-2 off-wh p-relative z-index-1 pt-258">
            <div className="ca-footer-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="ca-footer widget-1">
                                <div className="ca-ft-logo">
                                    <Link href="/"><img src="/assets/img/logo/ca-logo2.2.png" alt="" /></Link>
                                </div>
                                <div className="ca-ft-content-2 mb-24">
                                    <p className="pt-16">قدرتنا على الوصول العالمي، جنباً إلى جنب مع خبرتنا المحلية، تضمن نقل بضائعك بأمان وفي الوقت المحدد.</p>
                                </div>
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
                        <div className="col-lg col-md-6 mb-30">
                            <div className="ca-footer widget-2">
                                <h4 className="ca-title fnw-700 theme-black-2 pb-24">روابط سريعة</h4>
                                <div className="ca-footer-menu ca-footer-menu-2">
                                    <ul>
                                        <li><Link href="/">الرئيسية</Link></li>
                                        <li><Link href="/service">الخدمات</Link></li>
                                        <li><Link href="/about">من نحن</Link></li>
                                        <li><Link href="/blog">أحدث الأخبار</Link></li>
                                        <li><Link href="/contact">اتصل بنا</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg col-md-6 mb-30">
                            <div className="ca-footer widget-3">
                                <h4 className="ca-title fnw-700 theme-black-2 pb-24">روابط أخرى</h4>
                                <div className="ca-footer-menu ca-footer-menu-2">
                                    <ul>
                                        <li><a href="#">الصيانة</a></li>
                                        <li><a href="#">فريقنا</a></li>
                                        <li><a href="#">التقييمات والجوائز</a></li>
                                        <li><a href="#">الشخصية</a></li>
                                        <li><a href="#">الشهادات</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="ca-footer widget-4">
                                <h4 className="ca-title fnw-700 theme-black-2 pb-24">النشرة الإخبارية</h4>
                                <div className="ca-ft-content">
                                    <p className="pb-32">اشترك معنا واحصل على آخر الأخبار والمقالات</p>
                                </div>
                                <div className="ca-footer-email-sub ca-footer-email-sub-2">
                                    <form action="#">
                                        <input type="email" placeholder="عنوان البريد الإلكتروني.." />
                                    </form>
                                    <button className="ca-btn-primary-22" type="submit">
                                        اشترك الآن <span><i className="fa-solid fa-arrow-right"></i></span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="copy-right-border border-1"></div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <p className="copry-right-text copry-right-text-2 pt-24 pb-24">
                                حقوق النشر ©2024 كارجون. جميع الحقوق محفوظة
                            </p>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="copy-right-menu copy-right-menu-2 text-end pt-24 pb-24">
                                <ul>
                                    <li><a href="#">الشروط والأحكام</a></li>
                                    <li><a href="#">سياسة الخصوصية</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
