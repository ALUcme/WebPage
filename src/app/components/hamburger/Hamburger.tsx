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

    const handleClick = (dir: string) => {
        setDrop(false)
        router.push(dir)
    }

    return(
        <nav onClick={() => setDrop(!drop)} id={styles.wrapper} className={drop? '' : `pointer`}>
            {drop?
                <ul id={styles.list} className={styles.inline}>
                    <li onClick={() => setDrop(!drop)} className={`${styles.list_item} pointer_conteiner`}><SVGArrow/> Cerrar</li>
                    {HamburgerList.map(({ dir, name, main }) => (
                        <li 
                            key={dir} 
                            className={
                                main? `${styles.list_item_top} pointer_conteiner` :
                                `${styles.list_item} pointer_conteiner`
                            }
                            onClick={() => handleClick(dir)}
                        >
                            {name}
                        </li>
                    ))} 
                    <li className={`${styles.list_item_top} pointer_conteiner`}>
                        <a 
                            href="#Contacto"
                            onClick={() => setDrop(!drop)}
                            className={styles.navLink}
                        >
                            Contacto
                        </a>
                    </li>
                </ul>
            : 
                <div className={styles.inline} id={styles.hamburger}>
                    <SVGHambuerger/>
                </div>
            }
        </nav>
    )
}