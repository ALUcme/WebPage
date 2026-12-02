"use client";

import { useState, useEffect } from "react";
import { SVGArrow } from "@/app/assets/svg/SVGArrow";
import styles from "./goback.module.css";

export default function GoBack() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Volver arriba"
      className={`${styles.goback} ${visible ? styles.visible : ""}`}
    >
      <SVGArrow ang={90} />
    </button>
  );
}