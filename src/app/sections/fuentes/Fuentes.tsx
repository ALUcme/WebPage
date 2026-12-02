import TextBox from "@/app/components/textbox/TextBox";
import { fuente } from "@/app/constants/lists";

export default function Fuentes() {
    return (
        <section>
            <h2 className="title">Solucion</h2>
            {fuente.map(({ titulo, ref }, index) => (
                <TextBox key={index} Title={titulo} Content={ref} list={true}/>
            ))}
        </section>
    )
}