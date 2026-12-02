import Diagrama from "../sections/diagrama/Diagrama";
import Instrucciones from "../sections/instrucciones/Instrucciones";
import Memorias from "../sections/memorias";
import Problemas from "../sections/problemas/Problemas";
import Soluciones from "../sections/soluciones/Soluciones";
import Tabla from "../sections/tabla/Tabla";

export default function page() {
    return (
        <main>
            <Problemas />       {/* listo */}
            <Soluciones />      {/* listo */}
            <Memorias />
            <Instrucciones />   {/* listo */}
            <Tabla /> 
            <Diagrama />        {/* listo */}
        </main>
    )
}