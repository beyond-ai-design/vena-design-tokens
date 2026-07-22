import { useState } from "react";
import "@vena/design-tokens/css";

import "./mim-application-card.css";

export function MimApplicationCard() {
  const [mode, setMode] = useState("light");

  return (
    <section
      className="mimPreview"
      data-vena-brand="mim"
      data-vena-mode={mode}
      dir="rtl"
      lang="ar"
    >
      <button
        className="mimModeToggle"
        type="button"
        onClick={() => setMode(mode === "light" ? "dark" : "light")}
      >
        {mode === "light" ? "الوضع الداكن" : "الوضع الفاتح"}
      </button>

      <article className="mimApplicationCard">
        <header className="mimApplicationHeader">
          <div>
            <span className="mimEyebrow">طلب مستثمر</span>
            <h2>شركة التعدين العربية</h2>
          </div>
          <span className="mimStatus">قيد المراجعة</span>
        </header>

        <dl className="mimApplicationMeta">
          <div>
            <dt>رقم الطلب</dt>
            <dd>INV-2026-1048</dd>
          </div>
          <div>
            <dt>المرحلة الحالية</dt>
            <dd>التقييم الفني</dd>
          </div>
          <div>
            <dt>آخر تحديث</dt>
            <dd>22 يوليو 2026</dd>
          </div>
        </dl>

        <footer className="mimApplicationActions">
          <button className="mimPrimaryAction" type="button">
            فتح الطلب
          </button>
          <button className="mimSecondaryAction" type="button">
            عرض السجل
          </button>
        </footer>
      </article>
    </section>
  );
}
