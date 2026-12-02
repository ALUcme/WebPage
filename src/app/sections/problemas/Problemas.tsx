import TextBox from "@/app/components/textbox/TextBox";
import { problem } from "@/app/constants/lists";

export default function Problemas() {
    return (
        <section>
            <h2 className="title">Problemas</h2>
            {problem.map(({ cont, title }, index) => (
                <TextBox key={index} Title={title} Content={cont} list={true}/>
            ))}
        </section>
    )
}