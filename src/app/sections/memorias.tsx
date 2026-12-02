import TextBox from "../components/textbox/TextBox"
import { MEMORIAS } from "../constants/lists"
export default function Memorias() {
    return (
        <section id="Memorias">
            <h2 className={`title line`}>Instrucciones:</h2>
            {MEMORIAS.map(({ title, cont }, index) => (
                <TextBox key={index} Title={title} Content={cont}/>
            ))}
        </section>
    )
}