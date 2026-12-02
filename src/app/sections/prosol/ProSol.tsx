import styles from "./prosol.module.css";

export default function Prosol() {
  return (
    <section id="ProSol">
      <h2 className={`title line`}>Problemas y Soluciones:</h2>

      <div id={styles.table}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Problema</th>
                <th>Solución</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Extensión de inmediatos en operaciones lógicas:</strong> Constantes con el bit 15 en 1 en instrucciones como <code>andi</code> y <code>ori</code> se interpretaban por error como valores negativos.
                </td>
                <td>
                  Se implementó la señal de control <code>ExtOp</code> en el <code>Extensor_Inmediato</code> para alternar entre extensión con signo (<code>ExtOp = 1</code> en <code>addi</code>/<code>slti</code>) y extensión con ceros (<code>ExtOp = 0</code> en <code>andi</code>/<code>ori</code>).
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Desajuste en el ancho de buses de control:</strong> Incompatibilidad de bits entre las salidas de la <code>Unidad_Control</code>, <code>ALU_Control</code> y la entrada de selección de <code>ALUMIPS</code> al agregar operaciones de Formato I.
                </td>
                <td>
                  Se validaron los bloques por etapas en testbenches aislados (<code>TB_RegistrosI</code>), ampliando <code>ALU_Op</code> a 3 bits y ajustando las señales de control antes de integrar todo en <code>MIPS_Top</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Desfases y alineación en memoria de datos:</strong> Riesgo de lectura/escritura simultánea en el mismo ciclo y desalineación de direcciones en instrucciones <code>lw</code> y <code>sw</code>.
                </td>
                <td>
                  Se configuró escritura síncrona en flanco de subida (<code>MemWrite = 1</code>), lectura combinacional (<code>MemRead = 1</code>) y direccionamiento indexado por palabra (<code>Address[7:2]</code>).
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Cálculo de direcciones en saltos (beq y j):</strong> Necesidad de redirigir el flujo del programa sin perder la alineación de 4 bytes por instrucción ni afectar registros.
                </td>
                <td>
                  Se desplazó el inmediato 2 bits a la izquierda (<code>&lt;&lt; 2</code>) sumándolo a <code>PC + 4</code> cuando <code>Branch = 1</code> y <code>Zero = 1</code> en <code>beq</code>, y se concatenó <code>&#123;PC+4[31:28], indice_j, 2&apos;b00&#125;</code> para <code>j</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Valores indefinidos (x) al finalizar el programa:</strong> En la simulación (ciclos 19 y 20) aparecían señales indeterminadas tras ejecutar la última instrucción.
                </td>
                <td>
                  Se verificó que el comportamiento corresponde al avance natural del <code>PC</code> sobre direcciones vacías posteriores al archivo <code>.mem</code>, confirmando la ejecución completa del código previo.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}