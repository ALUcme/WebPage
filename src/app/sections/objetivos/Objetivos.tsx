import TextBox from "@/app/components/textbox/TextBox";
import { Objetive } from "@/app/constants/lists"; 

export default function Objetivos() {
    return (
        <section id="Objetivos">
            <h2 className={`title line`}>Objetivos:</h2>
            <TextBox Title="Objetivo general:" Content={Objetive.Objetive}/>
            <h3 className={`title`}>Objetivos individuales:</h3>
            {Objetive.points.map(({ obj }, index) => (
                <TextBox key={index} list={true} Content={obj}/>
            ))}
        </section>
    )
}