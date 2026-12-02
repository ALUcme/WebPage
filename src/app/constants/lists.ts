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
      { dir: "/psr#Problemas", name: "Problemas" },
      { dir: "/psr#Soluciones", name: "Soluciones" },
      { dir: "/psr#Memorias", name: "Memorias" },
      { dir: "/psr#Instrucciones", name: "Instrucciones" },
      { dir: "/psr#Tabla", name: "Tabla" },
      { dir: "/psr#Diagrama", name: "Diagrama" },
    ],
  },
  {
    dir: "/rc",
    name: "Cierre",
    links: [
      { dir: "/rc#Concluciones", name: "Concluciones" },
      { dir: "/rc#Fuentes", name: "Fuentes" },
    ]
  }
]

export const integrants = {
    'Mendoza Maciel Yara Abigail': 'yara200211',
    'Rodríguez López Rogelio Eduardo': 'rogeliorodriguez6539-sketch',
    'Espinosa de los Monteros López javier Antonio': 'YuzelRose'
}

export const CONCLUCIONES = [
    {
      miembro: 'Mendoza Maciel Yara Abigail',
      conclucion: [
        {reg: 'Extensión correcta de inmediatos (Extensor_Inmediato): Se comprobó que diferenciar entre extensión con signo (ExtOp = 1) y extensión con ceros (ExtOp = 0) es indispensable en MIPS. Esto permitió operar correctamente constantes negativas en addi y slti, evitando que valores altos en instrucciones lógicas como andi y ori (con el bit 15 en 1) se interpretaran por error como números negativos.'},
        {reg: 'Operaciones aritméticas, lógicas y de comparación (ALUMIPS): La ALU respondió de forma precisa a los códigos de control (ALUctl), resolviendo tanto operaciones básicas como comparaciones con signo ($signed(A) < $signed(B) en slt/slti) y activando la bandera Zero exactamente cuando la resta da cero para habilitar los saltos condicionales (beq).'},
        {reg: 'Sincronización y alineación en memoria (Memoria_Datos): Implementar escritura síncrona en el flanco de subida del reloj (MemWrite) y lectura combinacional (MemRead) direccionada por palabra (Address[7:2]) garantizó que las instrucciones sw y lw guardaran y recuperaran datos sin conflictos ni desfases de ciclo.'},
        {reg: 'Importancia de la validación por etapas (TB_RegistrosI y MIPS_Top_tb): Probar primero los bloques aislados de Formato I permitió detectar y corregir diferencias de ancho de bus (como adaptar los 3 bits de ALU_Control a los 4 bits de ALUMIPS y ajustar ALU_Op a 3 bits para ori y slti) antes de unir todo el procesador en MIPS_Top, logrando que el datapath monociclo ejecutara el programa completo sin errores.'},
      ]
    },
    {
      miembro: 'Rodríguez López Rogelio Eduardo',
      conclucion: [
        {reg: ''}
      ]
    },
    {
      miembro: 'Espinosa de los Monteros López javier Antonio',
      conclucion: [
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
    copy: "rogelio.rodriguez6539@alumnos.udg.mx ",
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

export const problem = [
  {
    title: '',
    cont: ''
  },
]

export const solution = [
  {
    title: '',
    cont: ''
  },
]

export const instruc = [
  {
    instruc: '',
    cont: ''
  },
]

export const source = [
  {
    titulo: '',
    ref: ''
  },
]