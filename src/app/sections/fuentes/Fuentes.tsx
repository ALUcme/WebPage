import TextBox from "@/app/components/textbox/TextBox";
import { SOURCE } from "@/app/constants/lists";

export default function Fuentes() {
    return (
        <section>
            <h2 className={`title line`}>Fuentes:</h2>
            {SOURCE.map(({ titulo, ref }, index) => (
                <TextBox key={index} Title={titulo} Content={ref} list={true}/>
            ))}
        </section>
    )
}