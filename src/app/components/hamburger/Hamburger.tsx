"use client";

import { Fragment, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SVGHambuerger } from "@/app/assets/svg/SVGHamburger";
import { SVGArrow } from "@/app/assets/svg/SVGArrow";
import { NAV_SECTIONS } from "@/app/constants/lists";
import styles from "./hamburger.module.css";

export default function Hamburger() {
  const router = useRouter();
  const pathname = usePathname();
  const [drop, setDrop] = useState(false);

  const navigate = (dir: string) => {
    setDrop(false);
    router.push(dir);
  };

  return (
    <nav
      id={styles.wrapper}
      className={drop ? "" : "pointer"}
      onClick={() => !drop && setDrop(true)}
    >
      {drop ? (
        <ul id={styles.list} className={styles.inline}>
          <li
            onClick={() => setDrop(false)}
            className={`${styles.list_item_top} pointer_conteiner`}
          >
            <SVGArrow /> Cerrar
          </li>

          {NAV_SECTIONS.map(({ dir, name, links }) => (
            <Fragment key={dir}>
              <li
                onClick={() => navigate(dir)}
                className={`${styles.list_item_top} pointer_conteiner`}
              >
                {name}
              </li>

              {pathname === dir &&
                links.map((sub) => (
                  <li
                    key={sub.dir}
                    onClick={() => navigate(sub.dir)}
                    className={`${styles.list_item} pointer_conteiner`}
                  >
                    {sub.name}
                  </li>
                ))}
            </Fragment>
          ))}

          <li
            onClick={() => navigate("#Contacto")}
            className={`${styles.list_item_top} pointer_conteiner`}
          >
            Contacto
          </li>
        </ul>
      ) : (
        <div className={styles.inline} id={styles.hamburger}>
          <SVGHambuerger />
        </div>
      )}
    </nav>
  );
}