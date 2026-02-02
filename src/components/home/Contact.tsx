"use client";

export default function Contact() {
    return (
        <section
            className="ca-contact-area-2 p-relative z-index-1 fix pt-100 pb-70"
            style={{ backgroundImage: 'url(/assets/img/contact/contact-bg-2.1.png)' }}
        >
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 mb-30">
                        <div className="ca-contact-from ca-contact-from-2 off-wh" data-aos="fade-right" data-aos-duration="800">
                            <div className="ca-contact-content-2">
                                <h4 className="ca-contact-title-2 theme-black-2 fnw-600">أرسل لنا رسالة</h4>
                                <p className="pt-16 pb-24">وقت الرد عليك خلال 30 دقيقة خلال ساعات العمل</p>
                            </div>
                            <form action="#">
                                <div className="row">
                                    <div className="col-md-6 mb-20">
                                        <input type="text" placeholder="الاسم الأول" />
                                    </div>
                                    <div className="col-md-6 mb-20">
                                        <input type="text" placeholder="اسم العائلة" />
                                    </div>
                                    <div className="col-md-6 mb-20">
                                        <input type="tel" placeholder="رقم الهاتف" />
                                    </div>
                                    <div className="col-md-6 mb-20">
                                        <input type="email" placeholder="البريد الإلكتروني" />
                                    </div>
                                    <div className="col-md-12 mb-20">
                                        <select className="ca-select">
                                            <option>نوع الخدمة</option>
                                            <option value="1">نقل بري</option>
                                            <option value="2">نقل بحري</option>
                                            <option value="3">نقل جوي</option>
                                            <option value="4">تخزين</option>
                                        </select>
                                    </div>
                                    <div className="col-md-12 mb-20">
                                        <textarea name="message" placeholder="الرسالة"></textarea>
                                    </div>
                                    <div className="submit-btn">
                                        <button className="ca-btn-primary-22" type="submit">
                                            إرسال الآن <span><i className="fa-solid fa-arrow-right"></i></span>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="col-lg-6 mb-30 d-none d-lg-block">
                        <div className="ca-location-area2 p-relative z-index-1" data-aos="fade-left" data-aos-duration="1000">
                            <div className="ca-location-item p-absolute ca-lca-1">
                                <img src="/assets/img/contact/ca-man2.1.png" alt="" />
                                <div className="ca-top-lc"><img src="/assets/img/icon/ca-lc-2.1.svg" alt="" /></div>
                                <div className="ca-lc-box"><p>198 شارع ويست 21th،<br />مدينة نيويورك 1010</p></div>
                            </div>
                            <div className="ca-location-item p-absolute ca-lca-2">
                                <img src="/assets/img/contact/ca-man2.1.png" alt="" />
                                <div className="ca-top-lc"><img src="/assets/img/icon/ca-lc-2.1.svg" alt="" /></div>
                                <div className="ca-lc-box"><p>198 شارع ويست 21th،<br />مدينة نيويورك 1010</p></div>
                            </div>
                            <div className="ca-location-item p-absolute ca-lca-3">
                                <img src="/assets/img/contact/ca-man2.3.png" alt="" />
                                <div className="ca-top-lc"><img src="/assets/img/icon/ca-lc-2.1.svg" alt="" /></div>
                                <div className="ca-lc-box"><p>198 شارع ويست 21th،<br />مدينة نيويورك 1010</p></div>
                            </div>
                            <div className="ca-location-item p-absolute ca-lca-4">
                                <img src="/assets/img/contact/ca-man2.4.png" alt="" />
                                <div className="ca-top-lc"><img src="/assets/img/icon/ca-lc-2.1.svg" alt="" /></div>
                                <div className="ca-lc-box"><p>198 شارع ويست 21th،<br />مدينة نيويورك 1010</p></div>
                            </div>
                            <div className="ca-location-item p-absolute ca-lca-5">
                                <img src="/assets/img/contact/ca-man2.5.png" alt="" />
                                <div className="ca-top-lc"><img src="/assets/img/icon/ca-lc-2.1.svg" alt="" /></div>
                                <div className="ca-lc-box"><p>198 شارع ويست 21th،<br />مدينة نيويورك 1010</p></div>
                            </div>
                            <div className="ca-location-item p-absolute ca-lca-6">
                                <img src="/assets/img/contact/ca-man2.6.png" alt="" />
                                <div className="ca-top-lc"><img src="/assets/img/icon/ca-lc-2.1.svg" alt="" /></div>
                                <div className="ca-lc-box"><p>198 شارع ويست 21th،<br />مدينة نيويورك 1010</p></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
