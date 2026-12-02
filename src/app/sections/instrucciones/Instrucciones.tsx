import TextBox from "@/app/components/textbox/TextBox";
import { INTRUC } from "@/app/constants/lists";

export default function Instrucciones() {
    return (
        <section id="Instrucciones">
            <h2 className={`title line`}>Instrucciones:</h2>
            {INTRUC.map(({ title, cont }, index) => (
                <TextBox key={index} Title={title} Content={cont}/>
            ))}
        </section>
    )
}