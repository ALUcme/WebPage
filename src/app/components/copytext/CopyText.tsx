'use client'
import styles from './copytext.module.css'
import { useState } from "react";

interface CopyTextProps {
    list: { text: string; copy: string }[];
    title?: string;
}

export default function CopyText({ list, title }: CopyTextProps) {
    const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

    const handleCopy = async (email: string) => {
        try {
            await navigator.clipboard.writeText(email)
            setCopiedEmail(email)
            setTimeout(() => setCopiedEmail(null), 2000)
        } catch (err) {
            console.error("Error al copiar el correo:", err)
        }
    }

    return (
        <div className={styles.wrapper}>
            {title && <h2 className={styles.title}>{title}</h2>}
            <ul className={styles.list}>
            {list.map(({ text, copy }) => {
                const isCopied = copiedEmail === copy

                return (
                <li key={text}>
                    <button
                        type="button"
                        onClick={() => handleCopy(copy)}
                        title={`Copiar ${copy}`}
                        className={`${styles.link} ${styles.copyBtn}`}
                    >
                    <span className={`${styles.textovf} pointer`}>{text}{" "}</span>
                    <span className={`${styles.badge} ${isCopied ? styles.copiedBadge : ""}`}>
                        {isCopied ? "¡Copiado!" : "Copiar"}
                    </span>
                    </button>
                </li>
                );
            })}
            </ul>
        </div>
    )
}