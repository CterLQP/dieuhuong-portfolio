"use client";

import { useLanguage } from "@/context/LanguageContext";

const eduKeys = ["edu1", "edu2", "edu3"];

export default function Education() {
  const { t } = useLanguage();

  return (
    <section className="cv" id="cv">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12">
            <h2>{t.education_title}</h2>

            <div className="education-row">
              {eduKeys.map((key) => (
                <div key={key} className="col-md-4 col-sm-6">
                  <div className="education-item">
                    <span className="date">{t[`${key}_date`]}</span>
                    <div className="school-name">{t[`${key}_school`]}</div>
                    <div className="degree-name">{t[`${key}_degree`]}</div>
                    <div className="degree-minor">{t[`${key}_minor`]}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <a
                href="https://drive.google.com/file/d/1EKZQsTcL2oXWXUY3V5P38oXswG_WCf17/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-custom"
              >
                {t.cv_button}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
