import Miembros from "./sections/miembros/Miembtos";
import Objetivos from "./sections/objetivos/Objetivos";
import Video from "./sections/video/Video";

export default function Home() {
  return (
    <main>
      <Miembros />
      <Objetivos />
      <Video videoId="POr7_DZBGbY" title="Demostración Arquitectura MIPS ALUcme" />
    </main>
  );
}
