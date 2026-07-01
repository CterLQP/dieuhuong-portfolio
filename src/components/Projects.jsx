"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

const projectsData = [
  {
    key: "project1",
    href: "#",
    img: "https://res.cloudinary.com/dd7gti2kn/image/upload/v1761549458/samples/people/Dieu%20Huong/Power%20BI.jpg",
    alt: "Projet Power BI",
  },
  {
    key: "project2",
    href: "https://drive.google.com/file/d/1HeAAuOvxqau5nU3auHQHhc2hgALxPVxF/view?usp=sharing",
    img: "https://res.cloudinary.com/dd7gti2kn/image/upload/v1761549560/samples/people/Dieu%20Huong/Analyse%20Locale.jpg",
    alt: "Analyse du développement local",
  },
  {
    key: "project3",
    href: "https://drive.google.com/file/d/1U3n3vC7s1y0is33q27Pphr7E9EKwv5lx/view?usp=sharing",
    img: "https://res.cloudinary.com/dd7gti2kn/image/upload/v1761549801/samples/people/Dieu%20Huong/Projet%20Nucl%C3%A9aire.png",
    alt: "Rôle du nucléaire",
  },
  {
    key: "project4",
    href: "https://drive.google.com/file/d/1S50BlzoaK6pTOJnu5WKeFLcG5DcDv2Or/view?usp=sharing",
    img: "https://res.cloudinary.com/dd7gti2kn/image/upload/v1761586663/samples/people/Dieu%20Huong/ai_otib27.jpg",
    alt: "Projet IA et Éthique",
    offset: true,
  },
  {
    key: "project5",
    href: "https://drive.google.com/file/d/1X1uSuCeqyYcRoFLJ-7HqRBvcBIgeKvqW/view?usp=sharing",
    img: "https://res.cloudinary.com/dd7gti2kn/image/upload/v1761586955/samples/people/Dieu%20Huong/policies_fsg6wm.jpg",
    alt: "Projet Intégration des immigrés",
  },
];

function ProjectCard({ project, t }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="frame fade-in-up" ref={cardRef}>
      <a
        href={project.href}
        className="thumbnail"
        target={project.href !== "#" ? "_blank" : undefined}
        rel="noopener noreferrer"
      >
        <Image
          src={project.img}
          alt={project.alt}
          fill
          style={{ objectFit: "cover" }}
          unoptimized
        />
      </a>
      <div className="frame-content">
        <h3>{t[`${project.key}_title`]}</h3>
        <p>{t[`${project.key}_desc`]}</p>
        <a
          href={project.href}
          target={project.href !== "#" ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="btn-custom btn-sm"
        >
          {t.project_button}
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const { t } = useLanguage();

  const row1 = projectsData.slice(0, 3);
  const row2 = projectsData.slice(3);

  return (
    <section className="folio" id="folio">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h2>{t.projects_title}</h2>

            {/* Row 1: 3 projects */}
            <div className="row">
              {row1.map((project) => (
                <div key={project.key} className="col-md-4 col-sm-6">
                  <ProjectCard project={project} t={t} />
                </div>
              ))}
            </div>

            {/* Row 2: 2 projects centered */}
            <div className="row" style={{ justifyContent: "center" }}>
              {row2.map((project) => (
                <div key={project.key} className="col-md-4 col-sm-6">
                  <ProjectCard project={project} t={t} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
