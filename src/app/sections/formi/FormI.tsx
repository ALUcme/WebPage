import Doc from "@/app/components/doc/Doc";
import { DOC } from "@/app/constants/lists";
import image from "@/app/assets/image/gtk/i.jpeg"

export default function FormI() {
    return(
        <section id="I">
            <Doc data={DOC[1]} src={image} />
        </section>
    )
}