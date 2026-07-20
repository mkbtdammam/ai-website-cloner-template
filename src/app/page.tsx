"use client";

import { useState } from "react";

type ModalKind = "contact" | "download" | "share" | null;

const topActions = [
  "البحث بواسطة",
  "حالة الأرض",
  "استخدام الأرض",
  "البلك والأرض",
  "البحث المتقدم",
  "مسح عناصر البحث",
];

const bottomActions = [
  { key: "location", label: "الموقع" },
  { key: "interest", label: "الاهتمام" },
  { key: "share", label: "شارك" },
  { key: "download", label: "تحميل" },
  { key: "contact", label: "اتصل" },
  { key: "lang", label: "الانجليزية" },
];

export default function Home() {
  const [modal, setModal] = useState<ModalKind>(null);
  const [isPlotOpen, setIsPlotOpen] = useState(false);

  return (
    <main dir="rtl" className="clone-root min-h-screen text-white">
      <section className="clone-map-frame">
        <header className="clone-topbar">
          <div className="clone-brand">ثروة / ماب</div>
          <div className="clone-top-actions">
            {topActions.map((action) => (
              <button key={action} type="button" className="clone-top-btn">
                {action}
              </button>
            ))}
          </div>
        </header>

        <button type="button" className="clone-plot-trigger" onClick={() => setIsPlotOpen(true)}>
          15
        </button>

        <footer className="clone-bottombar">
          {bottomActions.map((action) => (
            <button
              key={action.key}
              type="button"
              className="clone-bottom-btn"
              onClick={() => {
                if (action.key === "contact") setModal("contact");
                if (action.key === "download") setModal("download");
                if (action.key === "share") setModal("share");
              }}
            >
              {action.label}
            </button>
          ))}
        </footer>

        {isPlotOpen ? (
          <aside className="clone-panel">
            <button type="button" className="clone-close" onClick={() => setIsPlotOpen(false)}>
              ×
            </button>
            <h2 className="clone-panel-title">3 بلك • 15 أرض</h2>
            <p className="clone-panel-status">متاح</p>
            <div className="clone-grid">
              <div>3,472.11 SQ.M</div>
              <div>شرق جنوب غرب</div>
              <div>تجاري</div>
              <div>أرض زاوية: نعم</div>
            </div>
            <div className="clone-cta-list">
              <button type="button" className="clone-cta">
                أضف إلى اهتمامي
              </button>
              <button type="button" className="clone-cta">
                سجل اهتمامي للبلك بالكامل
              </button>
            </div>
          </aside>
        ) : null}

        {modal === "contact" ? (
          <section className="clone-modal">
            <button type="button" className="clone-close" onClick={() => setModal(null)}>
              ×
            </button>
            <h3>اتصل بنا</h3>
            <input className="clone-input" placeholder="الاسم الكامل" />
            <input className="clone-input" placeholder="رقم الهاتف" />
            <input className="clone-input" placeholder="البريد الإلكتروني" />
            <input className="clone-input" placeholder="الموضوع" />
            <textarea className="clone-input clone-textarea" placeholder="أدخل رسالتك" />
            <button type="button" className="clone-submit">
              أرسل طلبي
            </button>
          </section>
        ) : null}

        {modal === "download" ? (
          <section className="clone-modal clone-small-modal">
            <button type="button" className="clone-close" onClick={() => setModal(null)}>
              ×
            </button>
            <h3>تحميل المستندات</h3>
            <button type="button" className="clone-doc-btn">
              بوابة الخزم - الكتيب
            </button>
            <button type="button" className="clone-doc-btn">
              بوابة الخزم - بوابتك نحو أحلامك
            </button>
            <button type="button" className="clone-doc-btn">
              بوابة الخزم - المخطط
            </button>
          </section>
        ) : null}

        {modal === "share" ? (
          <section className="clone-modal clone-small-modal">
            <button type="button" className="clone-close" onClick={() => setModal(null)}>
              ×
            </button>
            <h3>شارك</h3>
            <div className="clone-share-row">
              <button type="button" className="clone-doc-btn">
                Whatsapp
              </button>
              <button type="button" className="clone-doc-btn">
                نسخ الرابط
              </button>
            </div>
          </section>
        ) : null}
      </section>
    </main>
  );
}
