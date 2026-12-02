export const NAV_SECTIONS = [
  {
    dir: "/",
    name: "Inicio",
    links: [
      { dir: "/#Miembros", name: "Miembros" },
      { dir: "/#Objetivos", name: "Objetivos" },
      { dir: "/#Diagrama", name: "Diagrama" },
    ],
  },
  {
    dir: "/psr",
    name: "Desarrollo",
    links: [
      { dir: "/psr#ProSol", name: "Problemas" },
      { dir: "/psr#Modulos", name: "Módulos" },
      { dir: "/psr#Instrucciones", name: "Instrucciones" },
      { dir: "/psr#Tabla", name: "Tabla" },
      { dir: "/psr#Diagrama", name: "Diagrama" },
    ],
  },
  {
    dir: "/tb",
    name: "Test beanch",
    links: [
      { dir: "/tb#R", name: "Formato R" },
      { dir: "/tb#I", name: "Formato I" },
      { dir: "/tb#JBeq", name: "J - Beq" },
    ],
  },
  {
    dir: "/rc",
    name: "Cierre",
    links: [
      { dir: "/rc#Conclusiones", name: "Conclusiones" },
      { dir: "/rc#Fuentes", name: "Fuentes" },
    ]
  }
]

export const Objetive = {
    Objetive: 'Diseñar, integrar y validar mediante simulación funcional un procesador monociclo basado en la arquitectura MIPS de 32 bits, demostrando el recorrido de datos, la sincronización por flanco de reloj y la generación de señales de control para la ejecución correcta de un conjunto de 13 instrucciones fundamentales (formatos R, I y J).',
    points: [
      {obj: 'Implementar los módulos fundamentales del datapath: Desarrollar e interconectar el Contador de Programa (PC), la memoria de instrucciones, el banco de 32 registros (garantizando la inmutabilidad de $zero), la ALU de 32 bits, la memoria de datos, los extensores de inmediato (con signo y con ceros), los multiplexores y la lógica de selección del siguiente PC.'},
      {obj: 'Diseñar la unidad de control jerárquica: Establecer la decodificación de los campos opcode y funct mediante la Unidad de Control Principal y el Control de ALU para activar las rutas de datos y escrituras de estado correspondientes a cada instrucción.'},
      {obj: 'Validar el conjunto de instrucciones y casos borde: Ejecutar pruebas reproducibles para las 13 instrucciones obligatorias (add, sub, slt, or, and, addi, slti, andi, ori, sw, lw, beq, j), verificando escenarios críticos como saltos condicionales tomados y no tomados, comparaciones con signo verdaderas y falsas, extensión de inmediatos negativos y protección de escritura en $zero.'},
      {obj: 'Analizar y documentar el comportamiento temporal: Contrastar los resultados esperados frente a los obtenidos mediante tablas de validación y el análisis de formas de onda, evidenciando el flujo completo de ejecución para cada formato de instrucción.'},
    ]
}


export const DEV = {
    'Mendoza Maciel Yara Abigail': 'yara200211',
    'Rodríguez López Rogelio Eduardo': 'rogeliorodriguez6539-sketch',
    'Espinosa de los Monteros López Javier Antonio': 'YuzelRose'
}

export const CONCLUCIONES = [
    {
      miembro: 'Mendoza Maciel Yara Abigail',
      conclusion: [
        {reg: 'Extensión correcta de inmediatos (Extensor_Inmediato): Se comprobó que diferenciar entre extensión con signo (ExtOp = 1) y extensión con ceros (ExtOp = 0) es indispensable en MIPS. Esto permitió operar correctamente constantes negativas en addi y slti, evitando que valores altos en instrucciones lógicas como andi y ori (con el bit 15 en 1) se interpretaran por error como números negativos.'},
        {reg: 'Operaciones aritméticas, lógicas y de comparación (ALUMIPS): La ALU respondió de forma precisa a los códigos de control (ALUctl), resolviendo tanto operaciones básicas como comparaciones con signo ($signed(A) < $signed(B) en slt/slti) y activando la bandera Zero exactamente cuando la resta da cero para habilitar los saltos condicionales (beq).'},
        {reg: 'Sincronización y alineación en memoria (Memoria_Datos): Implementar escritura síncrona en el flanco de subida del reloj (MemWrite) y lectura combinacional (MemRead) direccionada por palabra (Address[7:2]) garantizó que las instrucciones sw y lw guardaran y recuperaran datos sin conflictos ni desfases de ciclo.'},
        {reg: 'Importancia de la validación por etapas (TB_RegistrosI y MIPS_Top_tb): Probar primero los bloques aislados de Formato I permitió detectar y corregir diferencias de ancho de bus (como adaptar los 3 bits de ALU_Control a los 4 bits de ALUMIPS y ajustar ALU_Op a 3 bits para ori y slti) antes de unir todo el procesador en MIPS_Top, logrando que el datapath monociclo ejecutara el programa completo sin errores.'},
      ]
    },
    {
      miembro: 'Rodríguez López Rogelio Eduardo',
      conclusion: [
        {reg: "La verdad, lo más fácil de mi parte fue armar la lógica de control en sí: una vez que entiendes qué hace cada señal, el código sale bastante directo y limpio. Lo más complejo fue cuadrar todo el rompecabezas en conjunto —que las direcciones de memoria, los desplazamientos de bits y los saltos encajaran en un solo ciclo de reloj sin que nada se pisara— y además explicarlo de forma que se entendiera sin enredos."},
        {reg: "Los retos estuvieron en los detalles finos: revisar que todo cuadrara al integrar en el MIPS_Top, cubrir bien los casos clave en las pruebas y acomodar la simulación y las capturas para que se vieran claras. Lo más interesante fue ver cómo una simple instrucción termina moviendo el PC, saltando bloques o guardando un dato en memoria justo a tiempo."},
        {reg: "En resumen, me tocó la parte que decide qué pasa, dónde se guarda y hacia dónde brinca el programa, y ya quedó sacado adelante."},
      ]
    },
    {
      miembro: 'Espinosa de los Monteros López Javier Antonio',
      conclusion: [
        {reg: 'Con anterioridad en mi vida estudiantil había estudiado la estructura de un procesador y comprendía hasta cierto punto cómo ejecutaban los ciclos de fetching, operación y guardado de la información, pero mi comprensión era bastante superficial; o al menos de eso me di cuenta al desarrollar el PC, pues conforme avanzaba fui entendiendo el ciclo de mejor forma.'},
        {reg: 'Al diseñar el sistema de fetch, algo que me llamó mucho la atención es cómo, al estar cada instrucción compuesta por 4 bytes (32 bits), el incremento del contador permite avanzar ignorando los dos bits menos significativos para mantener la alineación en memoria; un detalle bastante ingenioso que me lleva a preguntarme si ese tamaño de palabra y salto de 4 en 4 se pensó desde el inicio aprovechando esa propiedad binaria o si se consolidó de forma natural durante la evolución de la arquitectura.'},
        {reg: 'Por otro lado, esta nueva comprensión del funcionamiento interno de un CPU me motiva a explorar cómo operan otras arquitecturas, qué tan similares son entre sí y de qué manera cambian la fórmula para llegar a los mismos resultados por otros caminos.'}
      ]
    }
]

export const TEAM_EMAILS = [
  {
    text: "YuzelRose",
    copy: "javier.espinosadelosmonteros5672@alumnos.udg.mx",
  },
  {
    text: "yara200211",
    copy: "yara.mendoza5654@alumnos.udg.mx",
  },
  {
    text: "rogeliorodriguez6539-sketch",
    copy: "rogelio.rodriguez6539@alumnos.udg.mx",
  },
]

export const ORG_LINKS = [
  {
    text: "/WebPage",
    linkref: "https://github.com/ALUcme/WebPage",
  },
  {
    text: "/Procesador",
    linkref: "https://github.com/ALUcme/Procesador",
  },
]

export const INTRUC = [
  {
    title: "Formato R: add, sub, and, or, slt (opcode = 000000)",
    cont: "Todas comparten opcode = 6'b000000 (RegDst=1, ALU_Src=0, en_BR=1, ALU_Op=3'b010) y se diferencian por el campo funct[5:0]: add (100000 → ALU_Ctl=010), sub (100010 → 110), and (100100 → 000), or (100101 → 001) y slt (101010 → 111), expandiéndose a 4 bits en la ALU. Escriben el resultado en el registro destino rd.",
  },
  {
    title: "addi (Add Immediate - Formato I | opcode = 001000)",
    cont: "Suma un registro fuente rs con una constante de 16 bits extendida con signo (ExtOp=1, ALU_Src=1, RegDst=0, en_BR=1). Genera ALU_Op=3'b000 (ALU_Ctl=010) y guarda el resultado en rt.",
  },
  {
    title: "andi / ori (Lógicas con Inmediato - Formato I | opcode = 001100 / 001101)",
    cont: "Operan rs contra un inmediato extendido con ceros (ExtOp=0, ALU_Src=1, en_BR=1) para evitar que el bit 15 en 1 se interprete como signo negativo. Usan ALU_Op=3'b011 (ALU_Ctl=000) para andi y ALU_Op=3'b100 (ALU_Ctl=001) para ori.",
  },
  {
    title: "slti (Set Less Than Immediate - Formato I | opcode = 001010)",
    cont: "Compara con signo si rs < inmediato extendido (ExtOp=1, ALU_Src=1, en_BR=1, ALU_Op=3'b101 → ALU_Ctl=111). Escribe 1 en rt si la condición se cumple o 0 en caso contrario.",
  },
  {
    title: "lw (Load Word - Formato I | opcode = 100011)",
    cont: "Calcula la dirección base + desplazamiento en la ALU (ALU_Src=1, ALU_Op=3'b000 → suma), lee una palabra de Memoria_Datos (MemRead=1, MemWrite=0) y la carga en rt mediante MemToReg=1 y en_BR=1.",
  },
  {
    title: "sw (Store Word - Formato I | opcode = 101011)",
    cont: "Calcula la dirección base + desplazamiento (ALU_Src=1, ALU_Op=3'b000 → suma) y guarda el contenido de rt en Memoria_Datos en flanco de subida (MemWrite=1, MemRead=0, en_BR=0).",
  },
  {
    title: "beq (Branch if Equal - Formato I | opcode = 000100)",
    cont: "Resta rs y rt en la ALU (ALU_Src=0, ALU_Op=3'b001 → ALU_Ctl=110). Si son iguales (Zero=1) y Branch=1, el PC salta a PC + 4 + (inm << 2); no escribe en registros ni memoria (en_BR=0).",
  },
  {
    title: "j (Jump - Formato J | opcode = 000010)",
    cont: "Salto incondicional (Jump=1, en_BR=0, MemWrite=0) que redirige el flujo formando la dirección de 32 bits mediante {PC+4[31:28], indice_j, 2'b00}.",
  },
];

export const MODULOS = [
  {
    title: "Unidad_Control (Tablero de interruptores)",
    cont: "Analiza los 6 bits más significativos de la instrucción (opcode, bits 31:26) para activar o desactivar las señales del datapath: habilita la escritura en registros (en_BR), selecciona entre el segundo registro o el inmediato extendido (ALU_Src), controla la lectura/escritura en memoria (MemRead y MemWrite) y decide si al banco de registros regresa la memoria o la ALU (MemToReg).",
  },
  {
    title: "ALU_Control (Traductor de operaciones)",
    cont: "Recibe la señal general ALU_Op (3 bits) de la Unidad de Control junto con los 6 bits funct en instrucciones tipo R para generar el código exacto ALU_Ctl (3 bits, adaptado a 4 bits al entrar a ALUMIPS). Ordena sumar (3'b010) en lw y sw para calcular la dirección base + desplazamiento, y restar (3'b110) en beq para activar la bandera Zero si ambos registros son iguales.",
  },
  {
    title: "Memoria_Datos",
    cont: "Almacena y recupera datos usando la dirección calculada por la ALU indexada por palabra (Address[7:2], ya que cada palabra mide 4 bytes). Escribe WriteData (registro rt) en el flanco de subida del reloj cuando MemWrite = 1 (sw) y entrega ReadData cuando MemRead = 1 (lw).",
  },
  {
    title: "Siguiente_PC y Saltos (beq y j)",
    cont: "Por defecto avanza de 4 en 4 bytes (PC + 4). En salto condicional (beq), si Branch = 1 y Zero = 1, suma PC + 4 más el inmediato extendido y desplazado (<< 2). En salto incondicional (j, Jump = 1), concatena los 4 bits altos de PC + 4 con el índice de 26 bits desplazado: {PC+4[31:28], indice_j, 2'b00}.",
  },
  {
    title: "Organización y precarga de memorias (Instrucciones y Datos)",
    cont: "El procesador sigue una arquitectura Harvard con memorias separadas de 32 bits por palabra: la Memoria de Instrucciones (inst_mem) es de solo lectura combinacional direccionada por PC[31:2] y se precarga al inicio de la simulación mediante $readmemh desde un archivo .mem con el código máquina en hexadecimal; la Memoria de Datos (Memoria_Datos) es de lectura combinacional (MemRead) y escritura síncrona (MemWrite) direccionada por palabra mediante Address[7:2].",
  },
  {
    title: "Program Counter (pc) y Memoria de Instrucciones (inst_mem)",
    cont: "El registro pc almacena la dirección de 32 bits de la instrucción en curso y se actualiza en cada flanco positivo de reloj (o vuelve a 0x00000000 con reset). Esta dirección alimenta a inst_mem, una memoria ROM combinacional indexada por palabra (PC[31:2]) que entrega los 32 bits de la instrucción actual.",
  },
  {
    title: "Banco de Registros (reg_bank)",
    cont: "Contiene los 32 registros de propósito general de 32 bits ($0 a $31) con dos puertos de lectura combinacional (rs y rt) y un puerto de escritura síncrona controlado por en_BR. Mantiene el registro $zero ($0) protegido por hardware en 0x00000000 sin importar las señales de escritura.",
  },
  {
    title: "Extensor_Inmediato",
    cont: "Convierte el campo inmediato de 16 bits (bits 15:0 de la instrucción) a una palabra de 32 bits controlada por ExtOp: replica el bit de signo (bit 15) cuando ExtOp = 1 (addi, slti, lw, sw, beq) o rellena los 16 bits superiores con ceros cuando ExtOp = 0 (andi, ori).",
  },
  {
    title: "ALUMIPS (Unidad Aritmético-Lógica)",
    cont: "Ejecuta operaciones de 32 bits entre el operando A (rs) y el operando B (rt o inmediato extendido) según el selector ALUctl: AND (0000), OR (0001), suma (0010), resta (0110), comparación con signo slt/slti (0111) y NOR (1100), generando además la bandera Zero = 1 cuando el resultado es 0.",
  },
];

export const SOURCE = [
  {
    titulo: "Patterson, D. A., & Hennessy, J. L. — Computer Organization and Design: The Hardware/Software Interface (MIPS Edition)",
    ref: "Referencia principal utilizada para el diseño del datapath monociclo de 32 bits, la codificación de instrucciones (Formatos R, I y J), la tabla de señales de la Unidad de Control y el cálculo de direcciones de salto (beq y j).",
  },
  {
    titulo: "Material del curso — Arquitectura de Computadoras (Universidad de Guadalajara)",
    ref: "Notas de clase, diagramas de bloques y especificaciones de prácticas para la implementación modular en Verilog HDL y validación mediante bancos de pruebas (testbenches).",
  },
  {
    titulo: "IEEE Std 1364 — Verilog Hardware Description Language & Documentación de Simulación",
    ref: "Estándar empleado para el modelado estructural y comportamental de los módulos (always @(*), flancos síncronos posedge clk y carga de memorias con $readmemh).",
  },
]

import { DocItem } from "./type";

export const DOC: DocItem[] = [
  {
    title: "Formato R",
    name: "tb_R_Op_2.v",
    info: {
      path: "./testbenches/Formato R",
      doc: [
        {
          data: "Estado Inicial: Tras reset (t = 12 ns), se activa en_w = 1, se fija ALU_Op = 3'b010 y se precargan $t0 ($8) = 20 (0x00000014) y $t1 ($9) = 15 (0x0000000F)."
        },
        {
          data: "Señales de Control: RegDst = 1, ALU_Src = 0, MemToReg = 0, en_BR = 1, ALU_Op = 3'b010 (decodificada vía funct[5:0])."
        }
      ],
      table: {
        head: ["Instrucción", "Hex (32b)", "Control (funct / ALU)", "Esperado vs. Observado", "Estado"],
        line: [
          ["add $t2, $t0, $t1", "0x01095020", "100000 / 010 (ADD)", "$t2 = 35 | Obs: 35 (0x00000023)", "PASS"],
          ["sub $t3, $t0, $t1", "0x01095822", "100010 / 110 (SUB)", "$t3 = 5 | Obs: 5 (0x00000005)", "PASS"],
          ["slt $t4, $t1, $t0", "0x0128602A", "101010 / 111 (SLT)", "$t4 = 1 | Obs: 1 (15 < 20)", "PASS"],
          ["slt $t5, $t0, $t1", "0x0109682A", "101010 / 111 (SLT)", "$t5 = 0 | Obs: 0 (20 < 15)", "PASS"],
          ["or $t6, $t0, $t1", "0x01097025", "100101 / 001 (OR)", "$t6 = 31 | Obs: 31 (0x0000001F)", "PASS"],
          ["and $t7, $t0, $t1", "0x01097824", "100100 / 000 (AND)", "$t7 = 4 | Obs: 4 (0x00000004)", "PASS"],
          ["add $zero, $t0, $t1", "0x01090020", "100000 / 010 (ADD)", "$zero = 0 | Obs: 0 (Protegido)", "PASS"]
        ]
      },
      cod: [
        `check_reg(5'd10, 32'd35, "add $t2, $t0, $t1  (20 + 15 = 35)");`,
        `check_reg(5'd0,  32'd0,  "add $zero, $t0, $t1 (Proteccion $zero == 0)");`
      ],
      exp: "En la captura (0 ns a 80 ns), tras liberar reset y precargar rd1 = 0x00000014 (20) y rd2 = 0x0000000F (15) en t = 12 ns, la instrucción add (0x01095020, funct = 20) activa alu_ctl_3b = 010 y calcula alu_out = 0x00000023 (35) con zero_flag = 0 antes del flanco de 15 ns, escribiendo en wdr = 0A ($t2) y avanzando pc_out a 0x00000004. En los ciclos siguientes se observan sub (0x00000005), slt verdadero (0x00000001), slt falso (0x00000000, Zero = 1 en 35 ns–45 ns), or (0x0000001F) y and (0x00000004). Finalmente, entre 65 ns y 75 ns (pc_out = 0x00000018), aunque alu_out = 0x00000023 con destino wdr = 00, el registro $zero permanece protegido en 0."
    }
  },
  {
    title: "Formato I y Casos Borde",
    name: "tb_RegistrosI_2.v",
    info: {
      path: "./testbenches/Formato I",
      doc: [
        {
          data: "Estado Inicial: Registros y memoria ram[0..63] limpios en 0; se inyectan operandos de prueba (0x00000014, 0xFFFF80FF, 0x00000110, 0xFFFFFFF6, 0x00000005) y el dato 0xCAFE1234 para validar extensión y memoria."
        },
        {
          data: "Señales de Control: RegDst = 0, ALU_Src = 1, en_BR = 1, ExtOp = 1 (extensión con signo en addi, slti, sw/lw) y ExtOp = 0 (extensión con ceros en andi, ori)."
        }
      ],
      table: {
        head: ["Instrucción (Caso)", "Hex (32b)", "Control / Inmediato", "Esperado vs. Observado", "Estado"],
        line: [
          ["addi $t1, $t0, -5", "0x2109FFFB", "ExtOp=1, ALU=2 | 0xFFFB", "Imm=0xFFFFFFFB, ALU=0x0000000F", "PASS"],
          ["andi $t2, $t0, 0x800F", "0x310A800F", "ExtOp=0, ALU=0 | 0x800F", "Imm=0x0000800F, ALU=0x0000800F", "PASS"],
          ["ori $t3, $t0, 0xF001", "0x350BF001", "ExtOp=0, ALU=1 | 0xF001", "Imm=0x0000F001, ALU=0x0000F111", "PASS"],
          ["slti $t4, $t0, -2", "0x290CFFFE", "ExtOp=1, ALU=7 | 0xFFFE", "-10 < -2 -> ALUOut = 0x00000001", "PASS"],
          ["slti $t4, $t0, -2 (Falso)", "0x290CFFFE", "ExtOp=1, ALU=7 | 0xFFFE", "5 < -2 -> ALUOut = 0x00000000 (Zero=1)", "PASS"],
          ["sw/lw 12($t0)", "0xAC08000C", "MemW=1, MemR=1 | 0x000C", "Dir=0x0C, ReadData=0xCAFE1234", "PASS"]
        ]
      },
      cod: [
        `inmediato = 16'h800F; ext_op = 1'b0; alu_ctl = 4'b0000; alu_a = 32'hFFFF80FF; #10;`,
        `check_val(alu_out, 32'h0000800F, "andi con bit 15 en 1 (ExtOp=0 -> 0x0000800F)");`,
        `inmediato = 16'hFFFE; ext_op = 1'b1; alu_ctl = 4'b0111; alu_a = 32'd5; #10;`,
        `check_val(alu_out, 32'd0, "slti negativo falso (5 < -2 -> 0)");`
      ],
      exp: "En la captura (0 ns a 65 ns), de 0 ns a 10 ns con inst = 0x2109FFFB y ExtOp = 1, Inmediato = 0xFFFB se extiende con signo a imm_ext = 0xFFFFFFFB y la ALU (ALUctl = 2) suma rs_val = 0x00000014 + (-5) = 0x0000000F. De 10 ns a 30 ns, ExtOp baja a 0 para andi (0x310A800F) y ori (0x350BF001), rellenando con ceros (0x0000800F y 0x0000F001) y produciendo 0x0000800F y 0x0000F111. Entre 30 ns y 50 ns, slti (ALUctl = 7, ExtOp = 1) evalúa verdadero (-10 < -2 -> alu_out = 1, Zero = 0) y falso (5 < -2 -> alu_out = 0, Zero = 1). Finalmente (50 ns a 65 ns), con inst = 0xAC08000C, la ALU calcula Address = 0x0000000C, escribe WriteData = 0xCAFE1234 con MemWrite = 1 y lo recupera en ReadData / mem_read_data al activar MemRead = 1."
    }
  },
  {
    title: "Control, Memoria y Saltos (beq / j)",
    name: "tb_Control_Saltos_Mem_2.v",
    info: {
      path: "./testbenches/Control y Saltos",
      doc: [
        {
          data: "Estado Inicial: reset = 1 durante 12 ns inicializa PC_Actual = 0x00000000, registros y ram[0..63] en 0. Al liberar reset = 0, MIPS_Top ejecuta las 20 instrucciones de instrucciones.mem."
        },
        {
          data: "Señales de Control: sw (MemWrite=1); lw (MemRead=1, MemToReg=1); beq (Branch=1, ALU_Op=001, pc_src = Branch & Zero_Flag); j (Jump=1)."
        }
      ],
      table: {
        head: ["PC / Instrucción", "Hex (32b)", "Control / Destino", "Esperado vs. Observado", "Estado"],
        line: [
          ["0x34: sw $t2, -12($t0)", "0xAD0AFFF4", "MemWrite=1 | Dir 0x08", "ram[2] = 0x23 | Obs: dr2=0x00000023", "PASS"],
          ["0x38: lw $s5, -12($t0)", "0x8D15FFF4", "MemRead=1, MemToReg=1", "$s5 ($15) = 0x23 | Obs: 0x00000023", "PASS"],
          ["0x3C: beq $t0, $t0, 1", "0x11080001", "Branch=1, Zero=1 -> 0x44", "Salta 0x40 | Obs: pc_src=1, PC=0x44", "PASS"],
          ["0x40: addi $s6, $0, 99", "0x20160063", "Omitida por beq", "No ejecuta | Obs: Saltada", "PASS"],
          ["0x44: j 19", "0x08000013", "Jump=1 -> jump_target=0x4C", "Salta 0x48 | Obs: pc_next=0x4C", "PASS"],
          ["0x48: addi $s7, $0, 0", "0x20170000", "Omitida por j", "No ejecuta | Obs: Saltada", "PASS"],
          ["0x4C: addi $s7, $0, 77", "0x2017004D", "en_br=1, alu_src=1", "$s7 ($17) = 0x4D | Obs: 0x0000004D", "PASS"]
        ]
      },
      cod: [
        `check_mem(6'd2,  32'd35, "sw $t2, -12($t0) -> ram[2] == 35");`,
        `check_reg(5'd21, 32'd35, "lw $s5, -12($t0) -> $s5 == 35");`,
        `check_reg(5'd22, 32'd0,  "beq $t0, $t0, 1 -> Salto tomado ($s6 omitido == 0)");`,
        `check_reg(5'd23, 32'd77, "j 19 -> Salto incondicional ejecutado ($s7 == 77)");`
      ],
      exp: "En la captura completa de MIPS_Top (0 ns a 200 ns), tras los bloques iniciales de Formato I y R, en PC_Actual = 0x00000034 (135 ns) sw (0xAD0AFFF4) suma 0x14 + 0xFFFFFFF4 = 0x00000008 y activa mem_write = 1 para guardar dr2 = 0x00000023 (35). En PC_Actual = 0x00000038 (145 ns), lw (0x8D15FFF4) activa mem_read = 1 y mem_to_reg = 1, llevando mem_read_data = 0x00000023 hacia Dato_Escrito_Reg con write_reg = 0x15 ($s5). En PC_Actual = 0x0000003C (155 ns), beq (0x11080001) enciende branch = 1 y Zero_Flag = 1, activando pc_src = 1 para cargar branch_target = 0x00000044 y saltar 0x40. Finalmente, en PC_Actual = 0x00000044 (165 ns), j (0x08000013) activa Jump = 1 y selecciona jump_target = 0x0000004C en pc_next, saltando 0x48 para ejecutar addi $s7, $zero, 77 (0x2017004D) y escribir 0x0000004D en write_reg = 0x17."
    }
  }
]