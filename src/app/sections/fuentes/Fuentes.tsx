import TextBox from "@/app/components/textbox/TextBox";
import { source } from "@/app/constants/lists";

export default function Fuentes() {
    return (
        <section>
            <h2 className="title">Solucion</h2>
            {source.map(({ titulo, ref }, index) => (
                <TextBox key={index} Title={titulo} Content={ref} list={true}/>
            ))}
        </section>
    )
}