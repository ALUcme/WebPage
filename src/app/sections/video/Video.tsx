import Style from "./video.module.css";

interface VideoProps {
  videoId?: string;
  title?: string;
}

export default function Video({
  videoId = "POr7_DZBGbY",
  title = "Demostración Arquitectura MIPS ALUcme",
}: VideoProps) {
  return (
    <section id="Video">
      <h2 className="title line">Video de Demostración:</h2>

      <div className={Style.videoWrapper}>
        <iframe
          className={Style.video}
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}
