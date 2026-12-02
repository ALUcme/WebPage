import TextBox from "@/app/components/textbox/TextBox";
import { instruc } from "@/app/constants/lists";

export default function Instrucciones() {
    return (
        <section>
            <h2 className="title">Instrucciones</h2>
            {instruc.map(({ instruc, cont }, index) => (
                <TextBox key={index} Title={instruc} Content={cont} list={true}/>
            ))}
        </section>
    )
}