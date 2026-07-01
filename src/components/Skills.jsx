"use client";

import { useLanguage } from "@/context/LanguageContext";

const skillsData = {
  languages: ["R (Bases)", "SQL", "Python", "HTML & CSS"],
  tools: ["Excel", "Power BI", "Talend", "Obsidian", "Github"],
  analysis: ["Nettoyage", "Exploration", "Visualisation", "Corrélation & Régression"],
};

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h2>{t.skills_title}</h2>
            <div className="row">
              <div className="col-md-4 col-sm-12">
                <h3>{t.skills_lang_title}</h3>
                <ul className="skills-list">
                  {skillsData.languages.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="col-md-4 col-sm-12">
                <h3>{t.skills_tools_title}</h3>
                <ul className="skills-list">
                  {skillsData.tools.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="col-md-4 col-sm-12">
                <h3>{t.skills_analysis_title}</h3>
                <ul className="skills-list">
                  {skillsData.analysis.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
