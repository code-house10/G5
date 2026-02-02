"use client";
import { useState } from 'react';

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(1); // Second item open by default

    const faqs = [
        {
            question: "ما هي سياستكم في حالة البضائع التالفة أو المفقودة؟",
            answer: "نحن نقدم تأميناً شاملاً على جميع الشحنات. في حالة فقدان أو تلف البضائع، نتعهد بتعويض العملاء وفقاً لشروط التأمين المتفق عليها."
        },
        {
            question: "ماذا أفعل إذا تأخرت شحنتي؟",
            answer: "يمكنك متابعة حالة شحنتك من خلال نظام التتبع الإلكتروني الخاص بنا. في حالة التأخير، فريق خدمة العملاء لدينا جاهز لمساعدتك على مدار الساعة."
        },
        {
            question: "هل يمكنكم التعامل مع البضائع ذات الأحجام الكبيرة أو الخاصة؟",
            answer: "نعم، نحن متخصصون في نقل البضائع ذات الأحجام الكبيرة والخاصة. لدينا فريق متخصص ومعدات حديثة للتعامل مع جميع أنواع البضائع."
        },
        {
            question: "ما أنواع البضائع التي يمكنكم نقلها؟",
            answer: "نستطيع نقل جميع أنواع البضائع باستثناء المواد الخطرة والمحظورة. نقدم حلولاً متخصصة للبضائع الحساسة والقابلة للتلف."
        },
        {
            question: "كيف يمكنني الحصول على عرض سعر لشحنتي؟",
            answer: "يمكنك الحصول على عرض سعر مجاني من خلال تعبئة نموذج الطلب على موقعنا أو الاتصال بفريق المبيعات مباشرة."
        },
        {
            question: "كيف تضمنون سلامة وأمن بضائعي؟",
            answer: "نستخدم أحدث التقنيات في التتبع والمراقبة. جميع شاحناتنا مجهزة بأنظمة GPS ونستخدم مستودعات آمنة مع كاميرات مراقبة على مدار الساعة."
        }
    ];

    return (
        <section className="ca-faq-area pt-100 pb-70">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-5 mb-30" data-aos="zoom-out" data-aos-duration="800">
                        <div className="ca-faq-content ca-sec-content-2">
                            <h5 className="ca-section-subtitle subtitle-bg-4 p-relative theme-color-2">الأسئلة الشائعة</h5>
                            <h2 className="ca-about-title theme-black-2 fnw-600 pt-16 ca-text-cap">
                                كل ما تحتاج لمعرفته: المساعدة والدعم
                            </h2>
                            <p className="pt-22 pb-32">
                                رضا عملائنا هو حجر الأساس لنجاحنا في كارجون. نفخر جداً بالتعليقات الإيجابية التي نتلقاها من الشركات حول العالم التي تعتمد على خبرتنا.
                            </p>
                        </div>
                        <div className="ca-faq-img-2 mr-50">
                            <img className="w-100" src="/assets/img/faq/ca-faq-2.1.png" alt="" />
                        </div>
                    </div>
                    <div className="col-lg-7 mb-30">
                        <div className="ca-acordion-area ml-50" data-aos="zoom-out-down" data-aos-duration="1000">
                            <div className="accordion" id="accordionExample">
                                {faqs.map((faq, index) => (
                                    <div key={index} className="ca-accordion-item mb-24">
                                        <h2 className="ca-accordion-header">
                                            <button
                                                className={`accordion-button ${openIndex === index ? '' : 'collapsed'}`}
                                                type="button"
                                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                            >
                                                {faq.question}
                                            </button>
                                        </h2>
                                        <div className={`accordion-collapse collapse ${openIndex === index ? 'show' : ''}`}>
                                            <div className="ca-accordion-body">
                                                <p>{faq.answer}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
