/**
 * Healthy — Datos de nutrición y ejercicios (imágenes Unsplash)
 */
const IMG = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=85&auto=format&fit=crop`;

const HEALTHY_ASSETS = {
  heroHome: IMG("1583454110551-21f2fa2ea236", 1400)
};

const BATIDOS = {
  proteicos: [
    {
      id: "smoothie_berry",
      name: "Berry Protein Blast",
      calories: 310, protein: 28, fat: 4,
      image: IMG("1553530664-ba11a7da3888"),
      tag: "Post-Entreno",
      ingredients: ["1 scoop proteína vainilla", "1/2 taza arándanos", "1 plátano", "250 ml leche de almendras", "1 cdta semillas de chía"],
      preparation: [
        "Añade primero el líquido en la batidora para evitar que la proteína se pegue.",
        "Incorpora el plátano, arándanos y la scoop de proteína.",
        "Bate 45–60 segundos a velocidad alta hasta textura cremosa.",
        "Añade la chía, mezcla 5 segundos y sirve bien frío."
      ],
      benefits: "Recuperación muscular rápida con antioxidantes y carbohidratos de calidad."
    },
    {
      id: "smoothie_choco",
      name: "Choco-Plátano Power",
      calories: 420, protein: 32, fat: 12,
      image: IMG("1572490122745-4959b075c7f4"),
      tag: "Volumen",
      ingredients: ["1 scoop proteína chocolate", "1 plátano grande", "1 cda crema de cacahuete", "30 g avena", "250 ml leche de soja"],
      preparation: [
        "Hidrata la avena 2 minutos con un poco de leche si la prefieres más suave.",
        "Combina todos los ingredientes en la batidora.",
        "Tritura 60 segundos; añade hielo si quieres más densidad.",
        "Decora con un poco de cacao puro por encima."
      ],
      benefits: "Alto aporte calórico y proteico ideal tras entrenamiento de fuerza intenso."
    },
    {
      id: "smoothie_oats",
      name: "Vainilla Oats Charger",
      calories: 350, protein: 26, fat: 6,
      image: IMG("1623428067917-40a94c4eac3b"),
      tag: "Energía",
      ingredients: ["1 scoop proteína vainilla", "40 g avena", "1/2 cdta canela", "250 ml leche de avena", "3 dátiles"],
      preparation: [
        "Remoja la avena 5 minutos en leche templada.",
        "Añade proteína, dátiles y canela; bate hasta homogeneizar.",
        "Si queda espeso, añade 50 ml más de leche.",
        "Sirve en vaso alto; perfecto como desayuno pre-entreno."
      ],
      benefits: "Energía sostenida gracias a carbohidratos complejos y fibra soluble."
    },
    {
      id: "smoothie_nut",
      name: "Super Nut Recovery",
      calories: 450, protein: 30, fat: 18,
      image: IMG("1610970881699-3369a5e85e67"),
      tag: "Hipertrofia",
      ingredients: ["1 scoop proteína vainilla", "1 cda crema de almendras", "4 nueces", "250 ml leche de coco", "1 cdta miel"],
      preparation: [
        "Tritura las nueces 10 segundos antes para textura más fina.",
        "Añade el resto de ingredientes y bate 50 segundos.",
        "Ajusta espesor con leche o hielo según preferencia.",
        "Consumir en los 30 min posteriores al entrenamiento."
      ],
      benefits: "Grasas saludables y proteína para maximizar la recuperación en fase de volumen."
    },
    {
      id: "smoothie_cafe",
      name: "Café Mocha Pro",
      calories: 280, protein: 30, fat: 5,
      image: IMG("1544787219-7f192ffc345a"),
      tag: "Mañana Activa",
      ingredients: ["1 scoop proteína chocolate", "1 espresso enfriado", "200 ml leche desnatada", "1 cdta cacao puro", "Hielo"],
      preparation: [
        "Prepara el café y déjalo enfriar 5 minutos.",
        "Vierte leche, proteína y cacao en la batidora con hielo.",
        "Bate 40 segundos hasta espuma ligera.",
        "Sirve al momento para mantener el sabor a café."
      ],
      benefits: "Combina cafeína natural con proteína para empezar el día con energía."
    },
    {
      id: "smoothie_mango",
      name: "Mango Tropical Gain",
      calories: 380, protein: 27, fat: 8,
      image: IMG("1505253216363-4ea4ebf0f0a3"),
      tag: "Recuperación",
      ingredients: ["1 scoop proteína vainilla", "1/2 mango maduro", "150 g yogur griego", "100 ml zumo de naranja", "1 cda coco rallado"],
      preparation: [
        "Pela el mango y corta en cubos.",
        "Mezcla con yogur, zumo y proteína; bate hasta cremoso.",
        "Espolvorea coco rallado al servir.",
        "Ideal tras cardio o sesiones largas."
      ],
      benefits: "Vitaminas, enzimas digestivas y proteína en un batido tropical saciante."
    }
  ],
  adelgazar: [
    {
      id: "smoothie_green",
      name: "Super Green Detox",
      calories: 180, protein: 4, fat: 1,
      image: IMG("1610970881699-3369a5e85e67"),
      tag: "Detox",
      ingredients: ["1 taza espinacas", "1/2 manzana verde", "Jengibre fresco", "Zumo de medio limón", "1 cdta chía", "200 ml agua de coco"],
      preparation: [
        "Lava bien las espinacas y la manzana.",
        "Introduce todo en la batidora empezando por el líquido.",
        "Bate 60 segundos; cuela si prefieres textura más ligera.",
        "Bebe en ayunas o como snack de media tarde."
      ],
      benefits: "Bajo en calorías, rico en micronutrientes y fibra para controlar el apetito."
    },
    {
      id: "smoothie_pinacolada",
      name: "Piña Colada Slimmer",
      calories: 210, protein: 12, fat: 2,
      image: IMG("1505252586556-445054ef2be3"),
      tag: "Saciante",
      ingredients: ["2 rodajas piña natural", "150 g yogur griego 0%", "1 cda coco rallado", "1 taza espinacas", "100 ml agua helada"],
      preparation: [
        "Usa piña fresca o congelada para más espesor sin azúcar añadida.",
        "Bate espinacas con el agua primero (método green smoothie).",
        "Añade piña, yogur y coco; tritura 45 segundos.",
        "Sirve muy frío."
      ],
      benefits: "Bromelina de la piña y proteína ligera para saciedad prolongada."
    },
    {
      id: "smoothie_strawberry",
      name: "Strawberry Light Chia",
      calories: 150, protein: 10, fat: 3,
      image: IMG("1461007072346-e0ef3019a5b7"),
      tag: "Bajo en Calorías",
      ingredients: ["1 taza fresas", "150 g yogur 0%", "1 cdta chía hidratada", "1/2 taza agua", "Stevia al gusto"],
      preparation: [
        "Hidrata la chía 10 minutos en agua.",
        "Bate fresas, yogur y agua hasta suave.",
        "Incorpora la chía y mezcla con cuchara.",
        "Refrigera 15 min si prefieres consistencia espesa."
      ],
      benefits: "Antioxidantes y fibra con mínimas calorías; calma antojos dulces."
    },
    {
      id: "smoothie_citrus",
      name: "Citrus Green Energy",
      calories: 130, protein: 3, fat: 1,
      image: IMG("1622597463832-0b2d1a55fbe8"),
      tag: "Termogénico",
      ingredients: ["1 rama apio", "1/2 pepino", "1 kiwi", "1 taza espinacas", "Zumo de pomelo"],
      preparation: [
        "Pela el kiwi y el pepino; trocea el apio.",
        "Exprime el pomelo y vierte en la batidora con el resto.",
        "Bate 50 segundos; no cuelves para conservar la fibra.",
        "Tomar antes de entrenar ligero o en ayunas."
      ],
      benefits: "Hidratación, vitamina C y efecto refrescante metabólico."
    },
    {
      id: "smoothie_beet",
      name: "Remolacha Athlete Red",
      calories: 165, protein: 6, fat: 2,
      image: IMG("1512621776950-a0d6f83c11bb"),
      tag: "Rendimiento",
      ingredients: ["1/2 remolacha cocida", "1 zanahoria", "1/2 manzana", "Jugo de limón", "150 ml agua", "Hielo"],
      preparation: [
        "Usa remolacha precocida o asada para suavizar el sabor.",
        "Bate zanahoria y manzana con el agua primero.",
        "Añade remolacha y limón; tritura hasta homogéneo.",
        "Ideal 60–90 min antes de cardio."
      ],
      benefits: "Nitratos naturales que pueden mejorar la resistencia y oxigenación."
    },
    {
      id: "smoothie_avocado",
      name: "Aguacate Slim Green",
      calories: 220, protein: 8, fat: 12,
      image: IMG("1525385133516-1f3ebbfa75b5"),
      tag: "Grasas Buenas",
      ingredients: ["1/4 aguacate maduro", "1 taza kale", "1/2 lima", "200 ml agua de coco", "Menta fresca", "Hielo"],
      preparation: [
        "Machaca ligeramente el aguacate con un tenedor antes de batir.",
        "Combina con kale, agua de coco y hielo.",
        "Añade menta y lima al final; pulsa 10 segundos.",
        "Textura cremosa perfecta para comida ligera."
      ],
      benefits: "Grasas monoinsaturadas que aumentan saciedad sin picos de azúcar."
    }
  ]
};

const EJERCICIOS = {
  pecho: [
    { id: "pecho_flexiones", name: "Flexiones de Pecho", desc: "Ejercicio con peso corporal para fortalecer pecho, tríceps y core.", muscles: "Pectoral mayor, tríceps, deltoides anterior", reps: "4×12-15", difficulty: "Principiante", tips: "Codos a 45°, abdomen activo, pecho casi roza el suelo.", image: IMG("1571019614242-c5c5dee9f50b"), rest: 60 },
    { id: "pecho_press_banca", name: "Press de Banca", desc: "Ejercicio rey para fuerza y masa del pectoral.", muscles: "Pectoral mayor, tríceps, deltoides", reps: "4×8-10", difficulty: "Intermedio", tips: "Escápulas retraídas, pies firmes, barra baja al pecho medio.", image: IMG("1576678927484-cc907957088c"), rest: 90 },
    { id: "pecho_aperturas", name: "Aperturas con Mancuernas", desc: "Aislamiento pectoral con gran estiramiento.", muscles: "Pectoral mayor", reps: "3×12-15", difficulty: "Intermedio", tips: "Codos semiflexionados, abre en arco amplio.", image: IMG("1581009146145-b5ef050c1498"), rest: 60 },
    { id: "pecho_inclinado", name: "Press Inclinado", desc: "Enfoca la porción clavicular del pecho.", muscles: "Pectoral superior, deltoides", reps: "4×10", difficulty: "Intermedio", tips: "Banco 30-45°, controla el descenso 2 segundos.", image: IMG("1598971639056-f7db13187540"), rest: 90 },
    { id: "pecho_fondos", name: "Fondos en Paralelas", desc: "Empuje con peso corporal para pecho inferior y tríceps.", muscles: "Pectoral inferior, tríceps", reps: "3×8-12", difficulty: "Avanzado", tips: "Inclínate ligeramente al frente para más pecho.", image: IMG("1597459283038-3916d0d6f1e5"), rest: 90 },
    { id: "pecho_cruces", name: "Cruces en Polea", desc: "Tensión constante en todo el recorrido.", muscles: "Pectoral mayor", reps: "3×15", difficulty: "Intermedio", tips: "Junta las manos al frente del pecho apretando 1 s.", image: IMG("1517836357463-d25dfeac3438"), rest: 45 }
  ],
  espalda: [
    { id: "espalda_dominadas", name: "Dominadas", desc: "Tracción vertical para dorsal ancho.", muscles: "Dorsal ancho, bíceps, romboides", reps: "4×6-10", difficulty: "Avanzado", tips: "Tira con los codos hacia las caderas, pecho arriba.", image: IMG("1534438327276-14e5300c3a48"), rest: 120 },
    { id: "espalda_remo_mancuerna", name: "Remo con Mancuerna", desc: "Trabajo unilateral de grosor de espalda.", muscles: "Dorsal, trapecio, romboides", reps: "3×10/lado", difficulty: "Intermedio", tips: "Espalda plana, tira hacia la cadera.", image: IMG("1601422407692-bc4d97485713"), rest: 60 },
    { id: "espalda_peso_muerto", name: "Peso Muerto", desc: "Cadena posterior completa.", muscles: "Erectores, glúteos, isquios, dorsal", reps: "4×6", difficulty: "Avanzado", tips: "Barra pegada a piernas, pecho alto, empuja el suelo.", image: IMG("1517836357463-d25dfeac3438"), rest: 120 },
    { id: "espalda_remo_barra", name: "Remo con Barra", desc: "Grosor de espalda media y baja.", muscles: "Dorsal, romboides", reps: "4×8-10", difficulty: "Intermedio", tips: "Torso 45°, barra al ombligo.", image: IMG("1541534741688-6078c6dda338"), rest: 90 },
    { id: "espalda_jalon", name: "Jalón al Pecho", desc: "Alternativa guiada a dominadas.", muscles: "Dorsal ancho, bíceps", reps: "3×12", difficulty: "Principiante", tips: "No balancees el torso; barra al pecho alto.", image: IMG("1571908973439-527cd7e49d90"), rest: 60 },
    { id: "espalda_facepull", name: "Face Pull", desc: "Salud de hombro y deltoides posterior.", muscles: "Deltoides posterior, trapecio", reps: "3×15", difficulty: "Principiante", tips: "Tira hacia la frente separando las manos.", image: IMG("1583454110551-21f2fa2ea236"), rest: 45 }
  ],
  biceps: [
    { id: "biceps_curl", name: "Curl con Mancuernas", desc: "Aislamiento clásico de bíceps.", muscles: "Bíceps braquial", reps: "3×12", difficulty: "Principiante", tips: "Codos fijos, supina al subir.", image: IMG("1581009146145-b5ef050c1498"), rest: 60 },
    { id: "biceps_martillo", name: "Curl Martillo", desc: "Braquiorradial y bíceps.", muscles: "Bíceps, braquiorradial", reps: "3×12", difficulty: "Principiante", tips: "Agarre neutro, sin balanceo.", image: IMG("1574680096145-05c39745a6f8"), rest: 60 },
    { id: "biceps_concentrado", name: "Curl Concentrado", desc: "Máxima contracción del pico.", muscles: "Bíceps braquial", reps: "3×12-15", difficulty: "Intermedio", tips: "Codo en muslo interno, sube controlado.", image: IMG("1583454110551-21f2fa2ea236"), rest: 45 },
    { id: "biceps_barra", name: "Curl con Barra Z", desc: "Carga pesada en bíceps.", muscles: "Bíceps, braquial", reps: "4×10", difficulty: "Intermedio", tips: "No arquees la espalda; rango completo.", image: IMG("1534438327276-14e5300c3a48"), rest: 75 },
    { id: "biceps_spider", name: "Curl Spider", desc: "Aislamiento sin impulso.", muscles: "Bíceps braquial", reps: "3×12", difficulty: "Intermedio", tips: "Banco inclinado, brazos perpendiculares al suelo.", image: IMG("1574680096145-05c39745a6f8"), rest: 60 }
  ],
  triceps: [
    { id: "triceps_fondos", name: "Fondos en Banco", desc: "Peso corporal para tríceps.", muscles: "Tríceps, deltoides", reps: "3×12-15", difficulty: "Principiante", tips: "Codos atrás, baja hasta 90°.", image: IMG("1518611012118-696072aa5798"), rest: 60 },
    { id: "triceps_copa", name: "Extensión tras Nuca", desc: "Estira la cabeza larga del tríceps.", muscles: "Tríceps (cabeza larga)", reps: "3×12", difficulty: "Principiante", tips: "Codos cerrados, solo mueve antebrazo.", image: IMG("1581009146145-b5ef050c1498"), rest: 60 },
    { id: "triceps_patada", name: "Patada de Tríceps", desc: "Aislamiento unilateral.", muscles: "Tríceps braquial", reps: "3×15", difficulty: "Principiante", tips: "Codo alto e inmóvil.", image: IMG("1574680096145-05c39745a6f8"), rest: 45 },
    { id: "triceps_frances", name: "Press Francés", desc: "Fuerza en tríceps con barra.", muscles: "Tríceps", reps: "4×10", difficulty: "Intermedio", tips: "Baja la barra a la frente, codos quietos.", image: IMG("1576678927484-cc907957088c"), rest: 75 },
    { id: "triceps_polea", name: "Extensión en Polea", desc: "Tensión constante en contracción.", muscles: "Tríceps", reps: "3×15", difficulty: "Principiante", tips: "Separa las manos al final del movimiento.", image: IMG("1534438327276-14e5300c3a48"), rest: 45 }
  ],
  hombros: [
    { id: "hombros_press", name: "Press Militar", desc: "Empuje vertical de hombros.", muscles: "Deltoides, tríceps", reps: "4×10", difficulty: "Intermedio", tips: "Core activo, no arquees lumbar.", image: IMG("1574680096145-05c39745a6f8"), rest: 90 },
    { id: "hombros_laterales", name: "Elevaciones Laterales", desc: "Anchura de hombros.", muscles: "Deltoides lateral", reps: "3×15", difficulty: "Principiante", tips: "Lidera con codos, peso moderado.", image: IMG("1583454110551-21f2fa2ea236"), rest: 60 },
    { id: "hombros_pajaros", name: "Pájaros", desc: "Deltoides posterior.", muscles: "Deltoides posterior", reps: "3×12", difficulty: "Principiante", tips: "Torso inclinado, abre en plano lateral.", image: IMG("1571019614242-c5c5dee9f50b"), rest: 60 },
    { id: "hombros_frontales", name: "Elevaciones Frontales", desc: "Deltoides anterior.", muscles: "Deltoides anterior", reps: "3×12", difficulty: "Principiante", tips: "Alterna brazos o usa mancuernas juntas.", image: IMG("1598971639056-f7db13187540"), rest: 60 },
    { id: "hombros_encogimiento", name: "Encogimientos", desc: "Trapecio superior.", muscles: "Trapecio", reps: "3×15", difficulty: "Principiante", tips: "Sube hombros recto, pausa arriba.", image: IMG("1517836357463-d25dfeac3438"), rest: 60 }
  ],
  piernas: [
    { id: "piernas_sentadillas", name: "Sentadilla Libre", desc: "Rey del tren inferior.", muscles: "Cuádriceps, glúteos, core", reps: "4×12", difficulty: "Principiante", tips: "Rodillas alineadas con pies, profundidad controlada.", image: IMG("1541534741688-6078c6dda338"), rest: 90 },
    { id: "piernas_zancadas", name: "Zancadas", desc: "Unilateral y equilibrio.", muscles: "Cuádriceps, glúteos", reps: "3×12/pierna", difficulty: "Principiante", tips: "Paso largo, torso erguido.", image: IMG("1574680096145-05c39745a6f8"), rest: 60 },
    { id: "piernas_hipthrust", name: "Hip Thrust", desc: "Máxima activación de glúteo.", muscles: "Glúteo mayor", reps: "4×12-15", difficulty: "Intermedio", tips: "Barbilla al pecho, aprieta arriba 2 s.", image: IMG("1518611012118-696072aa5798"), rest: 90 },
    { id: "piernas_bulgaras", name: "Sentadilla Búlgara", desc: "Intensidad unilateral.", muscles: "Cuádriceps, glúteos", reps: "3×10/pierna", difficulty: "Avanzado", tips: "Pie trasero elevado, baja vertical.", image: IMG("1434682881908-b16d30d1d2f3"), rest: 90 },
    { id: "piernas_prensa", name: "Prensa de Piernas", desc: "Fuerza guiada de cuádriceps.", muscles: "Cuádriceps, glúteos", reps: "4×12", difficulty: "Principiante", tips: "No bloquees rodillas; pies ancho hombros.", image: IMG("1571908973439-527cd7e49d90"), rest: 90 },
    { id: "piernas_femoral", name: "Curl Femoral", desc: "Isquiotibiales aislados.", muscles: "Isquiotibiales", reps: "3×12", difficulty: "Principiante", tips: "Caderas pegadas al banco.", image: IMG("1517836357463-d25dfeac3438"), rest: 60 },
    { id: "piernas_gemelos", name: "Elevación de Gemelos", desc: "Pantorrillas definidas.", muscles: "Gastrocnemio, sóleo", reps: "4×15-20", difficulty: "Principiante", tips: "Amplitud completa, pausa arriba.", image: IMG("1571019614242-c5c5dee9f50b"), rest: 45 }
  ],
  abdominales: [
    { id: "abs_crunch", name: "Crunch Abdominal", desc: "Flexión de columna, abdomen superior.", muscles: "Recto abdominal", reps: "3×20", difficulty: "Principiante", tips: "Costillas hacia cadera, sin tirar del cuello.", image: IMG("1571019613454-1c2f49b0d819"), rest: 45 },
    { id: "abs_plancha", name: "Plancha", desc: "Isométrico de core completo.", muscles: "Transverso, recto, glúteos", reps: "3×45-60 s", difficulty: "Principiante", tips: "Cuerpo en línea, glúteos activos.", image: IMG("1561487135-028ef8959710"), rest: 60 },
    { id: "abs_elevaciones", name: "Elevaciones de Piernas", desc: "Abdomen inferior.", muscles: "Recto inferior, psoas", reps: "3×12-15", difficulty: "Intermedio", tips: "Lumbar pegada, baja lento.", image: IMG("1518611012118-696072aa5798"), rest: 60 },
    { id: "abs_giros", name: "Giros Rusos", desc: "Oblicuos y rotación.", muscles: "Oblicuos", reps: "3×20", difficulty: "Principiante", tips: "Pecho alto, rota desde el tronco.", image: IMG("1571019613454-1c2f49b0d819"), rest: 45 },
    { id: "abs_mountain", name: "Mountain Climbers", desc: "Core dinámico y cardio.", muscles: "Core, flexores de cadera", reps: "4×30 s", difficulty: "Intermedio", tips: "Cadera baja, rodillas al pecho alternas.", image: IMG("1574680096145-05c39745a6f8"), rest: 45 },
    { id: "abs_deadbug", name: "Dead Bug", desc: "Estabilidad lumbar segura.", muscles: "Transverso, abdomen profundo", reps: "3×10/lado", difficulty: "Principiante", tips: "Espalda baja siempre en el suelo.", image: IMG("1518611012118-696072aa5798"), rest: 45 }
  ]
};
