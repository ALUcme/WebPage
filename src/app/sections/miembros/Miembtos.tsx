import PeelOff from "@/app/components/peelof/PeelOff";
import { integrants } from "@/app/constants/lists";
import styles from "./miembros.module.css";

export default function Miembros() {
    return (
        <section id="Miembros" className={styles.integrants}>
            <h2 className={`title line`}>Desarrolladores:</h2>
            {Object.entries(integrants).map(([nombre, github]) => (
                <PeelOff key={github} content={nombre} alt={github} /> 
            ))} 
        </section>
    )
}