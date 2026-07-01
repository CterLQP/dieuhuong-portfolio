"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const { t } = useLanguage();

  return (
    <header id="page-top">
      <div className="header-split-container-new">
        <div className="header-image-col-new">
          <Image
            src="https://res.cloudinary.com/dd7gti2kn/image/upload/v1761552254/samples/people/Dieu%20Huong/Dieu_Huong_Doan-removebg-preview_n1yslk.png"
            alt="Avatar Dieu Huong Doan"
            className="header-avatar-new"
            width={450}
            height={500}
            priority
            unoptimized
          />
        </div>
        <div className="header-text-col-new">
          <h1>{t.header_name}</h1>
          <p className="sous-titre">{t.header_title}</p>
          <p className="header-about-text">{t.about_desc}</p>
          <ul className="header-skills-new">
            {t.header_skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
