import Style from "./cod.module.css";

interface CodProps {
  data: string[];
}

export default function Cod({ data }: CodProps) {
  return (
    <div className={Style.codwrapper}>
      <h5>Extracto de codigo:</h5>
      <pre className={Style.cod}>
        <code>{data.join("\n")}</code>
      </pre>
    </div>
  );
}