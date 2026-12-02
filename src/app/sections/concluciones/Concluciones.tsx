import { Fragment } from "react";
import TextBox from "@/app/components/textbox/TextBox";
import { CONCLUCIONES } from "@/app/constants/lists";

export default function Concluciones() {
  return (
    <section id="Concluciones">
      <h1 className="title">Concluciones:</h1>

      {CONCLUCIONES.map(({ miembro, conclucion }) => (
        <Fragment key={miembro}>
          <h2 className="title">{miembro}</h2>
          {conclucion.map(({ reg }, index) =>
            reg ? (
              <TextBox key={`${miembro}-${index}`} Content={reg} />
            ) : null
          )}
        </Fragment>
      ))}
    </section>
  );
}