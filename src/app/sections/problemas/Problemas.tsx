import TextBox from "@/app/components/textbox/TextBox";
import { prblm } from "@/app/constants/lists";

export default function Problemas() {
    return (
        <section>
            <h2 className="title">Problemas</h2>
            {prblm.map(({ prblm }, index) => (
                <TextBox key={index} Content={prblm} list={true}/>
            ))}
        </section>
    )
}