import TextBox from "@/app/components/textbox/TextBox";
import { solution } from "@/app/constants/lists";

export default function Soluciones() {
    return (
        <section>
            <h2 className="title">Solucion</h2>
            {solution.map(({ cont, title }, index) => (
                <TextBox key={index} Title={title} Content={cont} list={true}/>
            ))}
        </section>
    )
}