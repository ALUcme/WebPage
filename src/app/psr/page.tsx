import Diagrama from "../sections/diagrama/Diagrama";
import Instrucciones from "../sections/instrucciones/Instrucciones";
import Memorias from "../sections/memorias";
import Prosol from "../sections/prosol/ProSol";
import Tabla from "../sections/tabla/Tabla";

export default function page() {
    return (
        <main>
            <Prosol />          {/* listo */}
            <Memorias />        {/* listo */}
            <Instrucciones />   {/* listo */}
            <Tabla />           {/* listo */}
            <Diagrama />        {/* listo */}
        </main>
    )
}