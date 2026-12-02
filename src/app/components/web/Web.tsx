import CopyText from "../copytext/CopyText";
import Org from "../org/Org";
import styles from "./web.module.css";
import { ORG_LINKS, TEAM_EMAILS } from "@/app/constants/lists";

export default function Web() {

  return (
    <section id="Contacto" className={styles.web}>
      <Org name="ALUcme" link="https://github.com/ALUcme" repos={ORG_LINKS} />
      <CopyText title="Correos:" list={TEAM_EMAILS}/>
    </section>
  );
}