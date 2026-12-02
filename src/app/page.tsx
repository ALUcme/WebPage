import Concluciones from "./sections/concluciones/Concluciones";
import Diagrama from "./sections/diagrama/Diagrama";
import Miembros from "./sections/miembros/Miembtos";
import Objetivos from "./sections/objetivos/Objetivos";

export default function Home() {
  return (
    <main>
      <Miembros />
      <Objetivos />
      <Diagrama />
      <Concluciones />
    </main>
  );
}
