import Doc from "@/app/components/doc/Doc";
import { DOC } from "@/app/constants/lists"; 
import image from "@/app/assets/image/gtk/PC.jpeg"

export default function FormR() {
    return(
        <section id="R">
            <Doc data={DOC[0]} src={image} />
        </section>
    )
}