import { Fragment } from "react";
import TextBox from "@/app/components/textbox/TextBox";
import { CONCLUCIONES } from "@/app/constants/lists";

export default function Concluciones() {
  return (
    <section id="Concluciones">
      <h2 className={`title line`}>Concluciones:</h2>

      {CONCLUCIONES.map(({ miembro, conclucion }) => (
        <Fragment key={miembro}>
          <h3 className="title">{miembro}</h3>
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