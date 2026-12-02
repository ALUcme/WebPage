import styles from "./tabla.module.css";

export default function Tabla() {
  return (
    <section id="Tabla">
      <h2 className={`title line`}>Tabla Completa de Validación (13 Instrucciones):</h2>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Instrucción y Formato</th>
              <th>Opcode / Funct</th>
              <th>Señales de Control Clave</th>
              <th>Caso de Prueba</th>
              <th>Resultado Validado en Simulación</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>addi</strong> (Formato I)</td>
              <td>op: <code>001000</code></td>
              <td>ALU_Src=1, en_BR=1, RegDst=0, ExtOp=1, ALU_Op=000</td>
              <td><code>addi $t0, $zero, 20</code> y <code>addi $t1, $t0, -5</code></td>
              <td><code>$t0 = 20</code> (0x14); con inmediato negativo <code>$t1 = 15</code> (0x0F).</td>
            </tr>
            <tr>
              <td><strong>add</strong> (Formato R)</td>
              <td>op: <code>000000</code> / fn: <code>100000</code></td>
              <td>RegDst=1, ALU_Src=0, en_BR=1, ALU_Op=010 (Ctl=010)</td>
              <td><code>add $t2, $t0, $t1</code> (20 + 15)</td>
              <td><code>$t2 = 35</code> (0x23) escrito correctamente en <code>rd</code>.</td>
            </tr>
            <tr>
              <td><strong>sub</strong> (Formato R)</td>
              <td>op: <code>000000</code> / fn: <code>100010</code></td>
              <td>RegDst=1, ALU_Src=0, en_BR=1, ALU_Op=010 (Ctl=110)</td>
              <td><code>sub $t3, $t0, $t1</code> (20 - 15)</td>
              <td><code>$t3 = 5</code> (0x05), bandera <code>Zero = 0</code>.</td>
            </tr>
            <tr>
              <td><strong>and</strong> (Formato R)</td>
              <td>op: <code>000000</code> / fn: <code>100100</code></td>
              <td>RegDst=1, ALU_Src=0, en_BR=1, ALU_Op=010 (Ctl=000)</td>
              <td><code>and $t4, $t0, $t1</code> (20 &amp; 15)</td>
              <td><code>$t4 = 4</code> (0x04) tras operación bit a bit.</td>
            </tr>
            <tr>
              <td><strong>or</strong> (Formato R)</td>
              <td>op: <code>000000</code> / fn: <code>100101</code></td>
              <td>RegDst=1, ALU_Src=0, en_BR=1, ALU_Op=010 (Ctl=001)</td>
              <td><code>or $t5, $t0, $t1</code> (20 | 15)</td>
              <td><code>$t5 = 31</code> (0x1F) tras operación lógica OR.</td>
            </tr>
            <tr>
              <td><strong>slt</strong> (Formato R)</td>
              <td>op: <code>000000</code> / fn: <code>101010</code></td>
              <td>RegDst=1, ALU_Src=0, en_BR=1, ALU_Op=010 (Ctl=111)</td>
              <td>15 &lt; 20 (verdadero) y 20 &lt; 15 (falso)</td>
              <td><code>$t6 = 1</code> cuando es verdadero; <code>$t7 = 0</code> cuando es falso.</td>
            </tr>
            <tr>
              <td><strong>andi</strong> (Formato I)</td>
              <td>op: <code>001100</code></td>
              <td>ALU_Src=1, en_BR=1, ExtOp=0, ALU_Op=011 (Ctl=000)</td>
              <td>Inmediato con bit 15 en 1 (<code>0x800F</code>)</td>
              <td><code>$s0 = 0x0000000F</code>; extensión con ceros evita signo negativo.</td>
            </tr>
            <tr>
              <td><strong>ori</strong> (Formato I)</td>
              <td>op: <code>001101</code></td>
              <td>ALU_Src=1, en_BR=1, ExtOp=0, ALU_Op=100 (Ctl=001)</td>
              <td>Inmediato con bit 15 en 1 (<code>0xF00F</code>)</td>
              <td><code>$s1 = 0x0000F00F</code>; mantiene altos los 16 bits superiores en 0.</td>
            </tr>
            <tr>
              <td><strong>slti</strong> (Formato I)</td>
              <td>op: <code>001010</code></td>
              <td>ALU_Src=1, en_BR=1, ExtOp=1, ALU_Op=101 (Ctl=111)</td>
              <td>Comparación con signo negativo (<code>-10 &lt; -2</code> y <code>5 &lt; -2</code>)</td>
              <td><code>$s4 = 1</code> (verdadero) y <code>$s2 = 0</code> (falso).</td>
            </tr>
            <tr>
              <td><strong>sw</strong> (Formato I)</td>
              <td>op: <code>101011</code></td>
              <td>ALU_Src=1, MemWrite=1, en_BR=0, ALU_Op=000</td>
              <td><code>sw $t2, -12($t0)</code> (0xAD0AFFF4)</td>
              <td>Ciclo 13: calcula dir <code>0x08</code> (20 - 12) y guarda <code>35</code> (0x23) en <code>Mem[2]</code>.</td>
            </tr>
            <tr>
              <td><strong>lw</strong> (Formato I)</td>
              <td>op: <code>100011</code></td>
              <td>ALU_Src=1, MemRead=1, MemToReg=1, en_BR=1</td>
              <td><code>lw $s5, -12($t0)</code> (0x8D15FFF4)</td>
              <td>Ciclo 14: lee <code>35</code> (0x23) desde <code>Mem[2]</code> (dir <code>0x08</code>) y lo carga en <code>$s5</code>.</td>
            </tr>
            <tr>
              <td><strong>beq</strong> (Formato I)</td>
              <td>op: <code>000100</code></td>
              <td>Branch=1, ALU_Src=0, en_BR=0, ALU_Op=001 (Ctl=110)</td>
              <td><code>beq $t0, $t0, +1</code> (0x11080001)</td>
              <td>Ciclo 15: <code>Zero=1</code>, salta de <code>0x3c</code> a <code>0x44</code> omitiendo <code>$s6</code> (queda en 0).</td>
            </tr>
            <tr>
              <td><strong>j</strong> (Formato J)</td>
              <td>op: <code>000010</code></td>
              <td>Jump=1, Branch=0, en_BR=0, MemWrite=0</td>
              <td><code>j 0x0000013</code> (0x08000013)</td>
              <td>Ciclo 16-17: salta a <code>0x4c</code> (<code>0x13 &lt;&lt; 2</code>) y ejecuta carga de <code>77</code> (0x4d) en <code>$s7</code>.</td>
            </tr>
            <tr>
              <td><strong>Caso Extra: Protección $zero</strong></td>
              <td>Reg destino: <code>5&apos;d0</code></td>
              <td><code>en_BR=1</code> apuntando a registro <code>$0</code></td>
              <td><code>add $zero, $t0, $t1</code></td>
              <td>El registro <code>$zero</code> permanece inmutable en <code>0x00000000</code>.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}