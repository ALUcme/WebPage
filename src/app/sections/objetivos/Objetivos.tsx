import TextBox from "@/app/components/textbox/TextBox";
import { GObjetive, Objetive1, Objetive2, Objetive3, Objetive4 } from "@/app/constants/texts";

export default function Objetivos() {
    return (
        <section id="Objetivos">
            <h2 className={`title line`}>Objetivos:</h2>
            <TextBox Title="Objetivo general:" Content={GObjetive}/>
            <TextBox Title="Objetivos individuales:" Content={Objetive1} list={true}/>
            <TextBox Content={Objetive2} list={true}/>
            <TextBox Content={Objetive3} list={true}/>
            <TextBox Content={Objetive4} list={true}/>
        </section>
    )
}