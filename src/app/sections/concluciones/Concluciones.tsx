import TextBox from "@/app/components/textbox/TextBox";
import { conclucions } from "@/app/constants/lists";

export default function Concluciones() {
    return (
        <section id="Concluciones">
            <h1 className="title">Concluciones:</h1>
            {Object.entries(conclucions).map(([nombre, conc]) => (
                <TextBox key={nombre} Title={nombre} Content={conc}/>
            ))}
        </section>
    )
}