import Doc from "@/app/components/doc/Doc";
import { DOC } from "@/app/constants/lists";
import image from "@/app/assets/image/gtk/JBeq.jpeg"

export default function JBeq() {
    return(
        <section id="JBeq">
            <Doc data={DOC[2]} src={image} />
        </section>
    )
}