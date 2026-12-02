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