"use client";
import Image, { type StaticImageData } from "next/image";
import styles from "./imagebox.module.css";
import { useEffect, useState } from "react";

interface ImageBoxProps {
  title?: string;
  src: string | StaticImageData;
  alt?: string;
}

export default function ImageBox({
  title,
  src,
  alt = "",
}: ImageBoxProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <figure className={styles.container}>
        {title && <h2 className={`title line`}>{title}</h2>}
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          className={styles.image}
          onClick={() => setIsOpen(true)}
        />
      </figure>

      {isOpen && (
        <div
          className={styles.overlay}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar imagen"
          >
            ✕
          </button>

          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()} // Evita cerrar si haces clic dentro de la imagen
          >
            <Image
              src={src}
              alt={alt}
              width={1600}
              height={1200}
              className={styles.expandedImage}
            />
          </div>
        </div>
      )}
    </>
  );
}