import TextBox from "@/app/components/textbox/TextBox";
import { slcn } from "@/app/constants/lists";

export default function Soluciones() {
    return (
        <section>
            <h2 className="title">Solucion</h2>
            {slcn.map(({ slcn }, index) => (
                <TextBox key={index} Content={slcn} list={true}/>
            ))}
        </section>
    )
}