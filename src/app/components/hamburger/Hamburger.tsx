'use client'
import { SVGHambuerger } from "@/app/assets/svg/SVGHamburger";
import { useState } from "react";
import { HamburgerList } from "@/app/constants/lists";
import styles from "./hamburger.module.css"
import { SVGArrow } from "@/app/assets/svg/SVGArrow";
import { useRouter } from "next/navigation";
export default function Hamburger(){
    const router = useRouter()
    const [drop, setDrop] = useState(false)

    return(
        <nav onClick={() => setDrop(true)} id={styles.wrapper} className={drop? '' : `pointer`}>
            {drop?
                <ul id={styles.list} className={styles.inline}>
                    <li onClick={() => setDrop(false)} className={`${styles.list_item} pointer_conteiner`}><SVGArrow/> Cerrar</li>
                    {HamburgerList.map((item) => (
                        <li key={item} className={`${styles.list_item} pointer_conteiner`}>
                            <a
                                href={`#${item}`}
                                onClick={() => setDrop(false)}
                                className={styles.navLink}
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            : 
                <div className={styles.inline} id={styles.hamburger}>
                    <SVGHambuerger/>
                </div>
            }
        </nav>
    )
}