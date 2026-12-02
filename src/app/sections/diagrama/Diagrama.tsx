import ImageBox from "@/app/components/imagebox/ImageBox";
import diagram from "@/app/assets/image/diagram.jpeg";

export default function Diagrama() {
    return (
        <section id="Diagrama">
          <ImageBox alt="Pulse primera vista" title="Diagrama de bloques:" src={diagram}/>
        </section>
    )
}