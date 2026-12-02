import TextBox from "../components/textbox/TextBox"
import { MODULOS } from "../constants/lists"
export default function Modulos() {
    return (
        <section id="Modulos">
            <h2 className={`title line`}>Módulos y Memorias:</h2>
            {MODULOS.map(({ title, cont }, index) => (
                <TextBox key={index} Title={title} Content={cont}/>
            ))}
        </section>
    )
}