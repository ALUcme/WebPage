import TextBox from "../textbox/TextBox";
import { DocItem } from "@/app/constants/type";
import Style from "./doc.module.css"
import ImageBox from "../imagebox/ImageBox";
import Image, { type StaticImageData } from "next/image";
import Cod from "../cod/Cod";

interface DocProps {
  data: DocItem;
  src: string | StaticImageData;
}

export default function Doc({ data, src }: DocProps) {
  return (
    <>
      <h2 className="title line">{data.title}</h2>
      <h3 className="title">TB: {data.name}</h3>
      <h4 className="title">RUTA: {data.info.path}</h4>

      <h4 className="title">Documentacion</h4>
      {data.info.doc.map((item, index) => (
        <TextBox key={index} list={true} Content={item.data} />
      ))}

      <h4 className="title">Tabla de test:</h4>
      <div className={Style.twrapper}>
        <table className={Style.table}>
          <thead>
            <tr>
              {data.info.table.head.map((col, i) => (
                <th key={i}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
          {data.info.table.line.map((row, rowIndex) => (
            <tr key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
            </tr>
          ))}
          </tbody>
        </table>
      </div>

      <h4 className="title">Resultados:</h4>

      <div className={Style.res}>
        <div className={Style.imageconteiner}>
          <ImageBox src={src} alt={`${data.title}GTK`}/>
        </div>

        <div className={Style.reswrap}>
          <TextBox Content={data.info.exp} />
        </div>
      </div>
    </>
  );
}