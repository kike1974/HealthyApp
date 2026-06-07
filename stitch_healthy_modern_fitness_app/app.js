/**
 * Healthy - Premium Fitness & Nutrición PWA
 * Core App Logic, Data, SPA Routing & HIIT Timer Engine
 */

// ==========================================
// 1. DATA REPOSITORY (Fitness & Nutrition)
// ==========================================

const FRASES_MOTIVADORAS = [
  "Tu cuerpo puede con todo. Es tu mente a la que tienes que convencer.",
  "La disciplina supera a la motivación en los días difíciles.",
  "No te rindas. Cada gota de sudor te acerca a tu mejor versión.",
  "Cada entrenamiento cuenta, cada bocado suma. Construye tu salud.",
  "Hoy es un gran día para mejorar. Haz que el día cuente.",
  "La fuerza no viene de la capacidad física, sino de una voluntad indomable.",
  "El único entrenamiento malo es el que decidiste no hacer.",
  "Tu salud es una inversión de por vida, no un gasto a corto plazo.",
  "Pequeños hábitos diarios crean resultados extraordinarios a largo plazo.",
  "El éxito es la suma de pequeños esfuerzos repetidos día tras día."
];

// ==========================================
// 1B. GAMIFICATION & PROGRESSION DATA
// ==========================================

const XP_LEVELS = [
  { level: 1,  name: "Novato Saludable",     minXP: 0      },
  { level: 2,  name: "Principiante Activo",  minXP: 200    },
  { level: 3,  name: "Atleta en Progreso",   minXP: 500    },
  { level: 4,  name: "Guerrero Fitness",     minXP: 1000   },
  { level: 5,  name: "Máquina Healthy",      minXP: 2000   },
  { level: 6,  name: "Élite Saludable",      minXP: 3500   },
  { level: 7,  name: "Leyenda del Fitness",  minXP: 6000   },
  { level: 8,  name: "Campeón Vital",        minXP: 10000  },
  { level: 9,  name: "Maestro Bienestar",    minXP: 15000  },
  { level: 10, name: "Ícono Healthy",        minXP: 25000  }
];

const BADGES = [
  { id: "first_exercise",   cat: "actividad", icon: "fitness_center",        name: "Primer Paso",       desc: "Completaste tu primer ejercicio",        xpReward: 100 },
  { id: "first_smoothie",   cat: "nutricion", icon: "local_drink",           name: "Nutricionista",     desc: "Preparaste tu primer batido",            xpReward: 100 },
  { id: "first_hiit",       cat: "timer",     icon: "timer",                 name: "¡Fuego!",           desc: "Completaste tu primera sesión HIIT",     xpReward: 100 },
  { id: "first_goal",       cat: "objetivos", icon: "emoji_events",          name: "Con Propósito",     desc: "Estableciste tu primer objetivo",        xpReward: 50  },
  { id: "first_challenge",  cat: "retos",     icon: "flag",                  name: "Retador",           desc: "Completaste tu primer reto diario",      xpReward: 100 },
  { id: "streak_3",         cat: "racha",     icon: "local_fire_department", name: "Racha de Fuego",    desc: "3 días consecutivos activo",             xpReward: 150 },
  { id: "streak_7",         cat: "racha",     icon: "whatshot",              name: "Semana Perfecta",   desc: "7 días consecutivos activo",             xpReward: 300 },
  { id: "streak_14",        cat: "racha",     icon: "star",                  name: "Dos Semanas",       desc: "14 días consecutivos activo",            xpReward: 500 },
  { id: "streak_30",        cat: "racha",     icon: "military_tech",         name: "Mes Invicto",       desc: "30 días consecutivos activo",            xpReward: 1000},
  { id: "exercises_10",     cat: "actividad", icon: "exercise",              name: "En Marcha",         desc: "10 ejercicios completados",              xpReward: 150 },
  { id: "exercises_50",     cat: "actividad", icon: "sports_gymnastics",     name: "Atleta Serio",      desc: "50 ejercicios completados",              xpReward: 300 },
  { id: "exercises_100",    cat: "actividad", icon: "workspace_premium",     name: "Centenario",        desc: "100 ejercicios completados",             xpReward: 500 },
  { id: "all_muscles",      cat: "actividad", icon: "accessibility_new",     name: "Cuerpo Completo",   desc: "Entrena los 7 grupos musculares",        xpReward: 250 },
  { id: "smoothies_5",      cat: "nutricion", icon: "blender",               name: "Licuado Pro",       desc: "5 batidos preparados",                   xpReward: 150 },
  { id: "smoothies_20",     cat: "nutricion", icon: "eco",                   name: "Nutrición Total",   desc: "20 batidos preparados",                  xpReward: 300 },
  { id: "smoothie_variety", cat: "nutricion", icon: "tune",                  name: "Catador Saludable", desc: "Prueba 8 batidos diferentes",            xpReward: 200 },
  { id: "hiit_5",           cat: "timer",     icon: "speed",                 name: "Intervalo Master",  desc: "5 sesiones HIIT completadas",            xpReward: 200 },
  { id: "hiit_20",          cat: "timer",     icon: "bolt",                  name: "Motor HIIT",        desc: "20 sesiones HIIT completadas",           xpReward: 400 },
  { id: "challenges_10",    cat: "retos",     icon: "military_tech",         name: "Retador Pro",       desc: "Completa 10 retos diarios",              xpReward: 250 },
  { id: "challenges_30",    cat: "retos",     icon: "workspace_premium",     name: "Héroe de Retos",    desc: "Completa 30 retos diarios",              xpReward: 500 },
];

const DAILY_CHALLENGES_POOL = [
  { id: "dc_abs",       icon: "conditions",     text: "Completa 1 ejercicio de abdominales", xp: 30, type: "exercise_group",  value: "abdominales" },
  { id: "dc_chest",     icon: "fitness_center", text: "Entrena el pecho hoy",               xp: 30, type: "exercise_group",  value: "pecho"       },
  { id: "dc_legs",      icon: "directions_run", text: "Realiza 1 ejercicio de piernas",     xp: 30, type: "exercise_group",  value: "piernas"     },
  { id: "dc_back",      icon: "exercise",       text: "Trabaja tu espalda hoy",             xp: 30, type: "exercise_group",  value: "espalda"     },
  { id: "dc_shoulders", icon: "person_play",    text: "Entrena los hombros hoy",            xp: 30, type: "exercise_group",  value: "hombros"     },
  { id: "dc_2ex",       icon: "done_all",       text: "Completa 2 ejercicios hoy",          xp: 40, type: "total_exercises", value: 2             },
  { id: "dc_3ex",       icon: "emoji_events",   text: "Completa la rutina completa (3)",    xp: 60, type: "total_exercises", value: 3             },
const BATIDOS = {
  proteicos: [
    {
      id: "smoothie_berry",
      name: "Berry Protein Blast",
      calories: 310, protein: 28, fat: 4, carbs: 32,
      image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
      tag: "Post-Entreno",
      ingredients: ["1 scoop de Proteína de Suero (Vainilla)", "1/2 taza de Arándanos", "1 Plátano maduro", "250ml de Leche de Almendras", "1 cucharadita de Semillas de Chía"],
      preparation: [
        "Añade primero los 250ml de leche de almendras en la batidora para evitar que la proteína se pegue al fondo.",
        "Incorpora el plátano troceado y los arándanos frescos o congelados.",
        "Agrega la scoop de proteína de vainilla y las semillas de chía.",
        "Bate a velocidad alta durante 45–60 segundos hasta obtener una textura cremosa y homogénea.",
        "Sirve inmediatamente en un vaso alto con hielo opcional."
      ],
      benefits: "Ideal para acelerar la síntesis proteica, combatir radicales libres con antioxidantes y recargar el glucógeno muscular tras el esfuerzo físico.",
      prepTime: "5 min",
      tips: ["Usa arándanos congelados para una textura más espesa sin agua.", "Añade una cucharada de yogur griego para más cremosidad.", "Si es muy espeso, agrega 50ml más de leche."],
      variants: ["Sustituye arándanos por frambuesas para más vitamina C.", "Cambia la leche de almendras por leche de coco para un sabor tropical."]
    },
    {
      id: "smoothie_choco",
      name: "Choco-Plátano Power",
      calories: 420, protein: 32, fat: 12, carbs: 45,
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
      tag: "Volumen",
      ingredients: ["1 scoop de Proteína de Vainilla/Chocolate", "1 Plátano grande", "1 cucharada de Crema de Cacahuete pura", "30g de Avena integral", "250ml de Leche de Soja"],
      preparation: [
        "Hidrata la avena 2 minutos con un poco de leche si la prefieres más suave al paladar.",
        "Trocea el plátano en rodajas y congélalo la noche anterior para textura tipo helado.",
        "Combina leche, plátano, crema de cacahuete y avena en la batidora.",
        "Añade la proteína por último y tritura 60 segundos a velocidad máxima.",
        "Decora con un poco de cacao puro en polvo por encima antes de servir."
      ],
      benefits: "Alto aporte calórico y proteico ideal tras entrenamiento de fuerza intenso. Perfecto para fases de volumen y ganancia de masa muscular.",
      prepTime: "5 min",
      tips: ["Congela el plátano para un batido más frío y denso.", "Usa crema de cacahuete sin azúcar añadida.", "Añade 1 cucharadita de cacao puro para sabor más intenso."],
      variants: ["Usa mantequilla de almendras en lugar de cacahuete para un perfil de grasas diferente.", "Añade 1 cucharadita de maca en polvo para más energía adaptógena."]
    },
    {
      id: "smoothie_oats",
      name: "Vainilla Oats Charger",
      calories: 350, protein: 26, fat: 6, carbs: 48,
      image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80",
      tag: "Energía Sostenida",
      ingredients: ["1 scoop de Proteína de Vainilla", "40g de Avena integral hidratada", "1/2 cucharadita de Canela molida", "250ml de Leche de Avena", "3 Dátiles Medjool sin hueso"],
      preparation: [
        "Remoja la avena en 100ml de leche de avena templada durante 5 minutos.",
        "Deshilacha los dátiles retirando el hueso y partiendo en trozos pequeños.",
        "Añade todos los ingredientes en la batidora: avena hidratada, leche restante, proteína, dátiles y canela.",
        "Bate a velocidad alta hasta que quede completamente homogéneo y sin grumos.",
        "Si queda muy espeso, añade 50ml más de leche. Sirve en vaso alto, ideal como desayuno pre-entreno."
      ],
      benefits: "Aporta carbohidratos de absorción lenta que liberan energía progresivamente y fibra saludable para optimizar la digestión.",
      prepTime: "8 min",
      tips: ["Remoja la avena la noche anterior en la nevera para una textura ultra suave.", "Los dátiles aportan dulzor natural sin necesidad de azúcar añadida.", "Añade 1/4 cucharadita de cardamomo para un sabor especiado exótico."],
      variants: ["Sustituye dátiles por plátano maduro para más frescor.", "Añade una cucharada de mantequilla de almendras para más grasas saludables."]
    },
    {
      id: "smoothie_nut",
      name: "Super Nut Recovery",
      calories: 450, protein: 30, fat: 18, carbs: 35,
      image: "https://images.unsplash.com/photo-1600718374662-0483d2b9da44?auto=format&fit=crop&w=600&q=80",
      tag: "Hipertrofia",
      ingredients: ["1 scoop de Proteína de Suero", "1 cucharada de Crema de Almendras", "4 Nueces picadas", "250ml de Leche entera de coco", "1 cucharadita de Miel pura de abeja"],
      preparation: [
        "Tritura las nueces en seco 10 segundos antes de añadir los líquidos para mejorar la textura.",
        "Agrega la leche de coco, crema de almendras y miel.",
        "Añade la proteína de suero y bate durante 50 segundos a velocidad alta.",
        "Ajusta la consistencia añadiendo más leche o hielo según tu preferencia.",
        "Consumir en los 30 minutos posteriores al entrenamiento para máxima absorción."
      ],
      benefits: "Rico en grasas saludables monoinsaturadas y calcio. Excelente opción saciante e hiperproteica para entrenamientos intensos de fuerza.",
      prepTime: "5 min",
      tips: ["La leche de coco entera aporta grasas de cadena media de rápida absorción.", "Usa miel cruda sin procesar para conservar sus enzimas naturales.", "Refrigera 15 minutos antes de tomar para un sabor más intenso."],
      variants: ["Añade 1/2 plátano congelado para más dulzor y textura.", "Sustituye nueces por anacardos para un sabor más suave y cremoso."]
    },
    {
      id: "smoothie_coffee",
      name: "Coffee Banana Fuel",
      calories: 380, protein: 29, fat: 8, carbs: 40,
      image: "https://images.unsplash.com/photo-1506525991161-e2f717ba69d2?auto=format&fit=crop&w=600&q=80",
      tag: "Pre-Entreno Activo",
      ingredients: ["1 taza de Café Espresso frío", "1 Plátano congelado", "1 scoop de Proteína de Chocolate", "150ml de Leche de Almendras", "1 cucharada de Avena"],
      preparation: [
        "Prepara el espresso y déjalo enfriar completamente o usa café preparado del día anterior refrigerado.",
        "Congela el plátano pelado y en rodajas al menos 2 horas antes.",
        "Vierte el café frío, leche, plátano congelado y avena en la batidora.",
        "Agrega la proteína de chocolate y bate 50 segundos hasta que quede cremoso y espumoso.",
        "Sirve inmediatamente para aprovechar la espuma natural del café."
      ],
      benefits: "Combina la cafeína estimulante con los azúcares naturales del plátano y proteínas limpias. Ideal para activar tu energía pre-entreno.",
      prepTime: "5 min",
      tips: ["Usa café de alta calidad para un mejor perfil de sabor.", "El plátano congelado sustituye el hielo manteniendo todo el sabor.", "Añade 1/4 cucharadita de canela para realzar el aroma del café."],
      variants: ["Sustituye espresso por té matcha para una estimulación más suave.", "Añade 1 cucharadita de cacao en polvo para hacerlo mocha."]
    },
    {
      id: "smoothie_mango_turmeric",
      name: "Mango Turmeric Glow",
      calories: 340, protein: 25, fat: 5, carbs: 42,
      image: "https://images.unsplash.com/photo-1623065422902-30a2ad299bf4?auto=format&fit=crop&w=600&q=80",
      tag: "Anti-Inflamatorio",
      ingredients: ["1/2 Mango fresco maduro", "1 scoop de Proteína de Vainilla", "1/2 cucharadita de Cúrcuma en polvo", "1 trozo de Jengibre fresco (1cm)", "250ml de Leche de Coco"],
      preparation: [
        "Pela el mango y corta en cubos. Si está muy maduro, úsalo directamente; si no, congélalo 1 hora.",
        "Ralla el jengibre fresco o córtalo en trozos muy pequeños.",
        "Combina mango, leche de coco y jengibre en la batidora primero.",
        "Añade cúrcuma y proteína de vainilla. Bate 50 segundos a velocidad alta.",
        "Prueba el dulzor: si necesitas más, añade una cucharadita de miel cruda."
      ],
      benefits: "La cúrcuma y el jengibre reducen el estrés oxidativo e inflamatorio en las articulaciones, favoreciendo la recuperación de tejidos.",
      prepTime: "6 min",
      tips: ["Añade una pizca de pimienta negra con la cúrcuma para aumentar su absorción hasta un 2000%.", "Usa mango Ataulfo maduro para la máxima dulzura.", "La leche de coco resalta el perfil tropical del mango."],
      variants: ["Añade medio plátano para más cremosidad y calorías.", "Sustituye leche de coco por yogur griego para más proteína."]
    },
    {
      id: "smoothie_strawberry_protein",
      name: "Strawberry Cheesecake Shake",
      calories: 360, protein: 31, fat: 7, carbs: 38,
      image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=600&q=80",
      tag: "Postre Saludable",
      ingredients: ["200g de Fresas frescas", "1 scoop de Proteína de Fresa", "150g de Queso fresco 0%", "150ml de Leche de Almendras", "1/2 cucharadita de Vainilla en pasta"],
      preparation: [
        "Lava y desinfecta las fresas, retira los tallos verdes.",
        "Tritura primero las fresas con la leche de almendras para crear la base líquida.",
        "Añade el queso fresco, la proteína y la vainilla.",
        "Bate 60 segundos hasta obtener una textura densa y suave.",
        "Refrigera 10 minutos antes de tomar para una experiencia tipo cheesecake fría."
      ],
      benefits: "Alta proteína con bajo contenido en grasa. Las fresas aportan vitamina C y antioxidantes que mejoran la recuperación muscular.",
      prepTime: "5 min",
      tips: ["Usa fresas de temporada para el sabor más intenso.", "El queso fresco 0% aporta caseína de liberación lenta, ideal antes de dormir.", "Añade 2-3 galletas de avena trituradas para el efecto cheesecake completo."],
      variants: ["Sustituye fresas por moras para más antioxidantes.", "Añade una cucharada de coco rallado para un toque tropical."]
    },
    {
      id: "smoothie_peanutbutter_banana",
      name: "PB Banana Muscle Shake",
      calories: 480, protein: 35, fat: 16, carbs: 48,
      image: "https://images.unsplash.com/photo-1481070555726-e2fe8357b7eb?auto=format&fit=crop&w=600&q=80",
      tag: "Masa Muscular",
      ingredients: ["2 cucharadas de Mantequilla de Cacahuete natural", "2 Plátanos maduros", "1 scoop de Proteína de Chocolate", "250ml de Leche entera", "30g de Avena", "Hielo"],
      preparation: [
        "Congela un plátano la noche anterior para mejor textura; usa el segundo fresco.",
        "Añade la leche a la batidora primero, luego la avena para pre-hidratarla.",
        "Agrega los plátanos, mantequilla de cacahuete y proteína.",
        "Añade un puñado de hielo para densidad.",
        "Bate 60-70 segundos hasta textura completamente homogénea."
      ],
      benefits: "Batido hipercalórico para maximizar el superávit calórico. La combinación plátano-proteína-cacahuete es una de las más efectivas para hipertrofia.",
      prepTime: "5 min",
      tips: ["Usa mantequilla de cacahuete natural (solo cacahuetes) sin aceites añadidos.", "Añade proteína en polvo al final para evitar grumos.", "Puedes añadir 1 cucharadita de miel para más carbohidratos de rápida absorción."],
      variants: ["Sustituye leche entera por leche de avena para versión vegana.", "Añade una cucharada de yogur griego para más proteína y acidez."]
    }
  ],
  adelgazar: [
    {
      id: "smoothie_green",
      name: "Super Green Detox",
      calories: 180, protein: 4, fat: 1, carbs: 22,
      image: "https://images.unsplash.com/photo-1610970881699-44a5587caaec?auto=format&fit=crop&w=600&q=80",
      tag: "Detox & Slim",
      ingredients: ["1 taza de Espinacas tiernas", "1/2 Manzana verde", "1 trozo de Jengibre fresco", "Zumo de 1/2 Limón", "1 cucharadita de Chía", "200ml de Agua de Coco"],
      preparation: [
        "Lava bien las espinacas y la manzana verde bajo agua fría.",
        "Introduce el agua de coco en la batidora como primer elemento líquido.",
        "Añade las espinacas, la manzana troceada, el jengibre y el zumo de limón.",
        "Agrega la chía y bate 60 segundos a velocidad alta.",
        "Cuela si prefieres textura más ligera. Bebe en ayunas o como snack de media tarde."
      ],
      benefits: "Elimina la retención de líquidos, aporta vitaminas A y C esenciales, y la chía proporciona fibra altamente saciante para controlar el apetito.",
      prepTime: "5 min",
      tips: ["Bebe siempre en ayunas para maximizar el efecto depurativo.", "Usa jengibre fresco (no en polvo) para mayor potencia.", "No cueles para aprovechar toda la fibra de las espinacas."],
      variants: ["Sustituye manzana por pepino para más hidratación.", "Añade media cucharadita de spirulina para un boost de micronutrientes."]
    },
    {
      id: "smoothie_pinacolada",
      name: "Piña Colada Slimmer",
      calories: 210, protein: 12, fat: 2, carbs: 28,
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
      tag: "Diurético",
      ingredients: ["2 rodajas de Piña natural", "150g de Yogur Griego 0%", "1 cucharada de Coco rallado", "1 taza de Espinacas", "100ml de Agua helada"],
      preparation: [
        "Usa piña fresca o congelada; la congelada aporta más espesor sin añadir azúcar.",
        "Bate primero las espinacas con el agua helada usando el método green smoothie.",
        "Añade la piña en trozos, el yogur griego y el coco rallado.",
        "Tritura 45 segundos a velocidad alta hasta obtener una textura densa.",
        "Sirve muy frío en vaso largo decorado con coco rallado."
      ],
      benefits: "La bromelina de la piña favorece la digestión de las proteínas y actúa como un excelente diurético natural. Bajo en grasas y sorprendentemente saciante.",
      prepTime: "5 min",
      tips: ["La piña congelada elimina la necesidad de hielo y mantiene más nutrientes.", "El yogur griego 0% aporta proteínas sin añadir calorías.", "Añade lima en lugar de limón para un toque más tropical."],
      variants: ["Añade 1/2 pepino para más efecto diurético.", "Sustituye yogur por kéfir para el doble de probióticos."]
    },
    {
      id: "smoothie_strawberry",
      name: "Strawberry Light Chia",
      calories: 150, protein: 10, fat: 3, carbs: 18,
      image: "https://images.unsplash.com/photo-1588740822457-3f956c3ad5d0?auto=format&fit=crop&w=600&q=80",
      tag: "Bajo en Calorías",
      ingredients: ["1 taza de Fresas frescas", "150g de Yogur natural 0%", "1 cucharadita de Chía hidratada", "1/2 taza de Agua", "Estevia al gusto"],
      preparation: [
        "Hidrata la chía en 50ml de agua fría durante 10 minutos hasta que forme un gel.",
        "Lava y desinfecta las fresas, retira el pedúnculo verde.",
        "Bate fresas, yogur y agua fría hasta obtener una mezcla suave.",
        "Incorpora la chía hidratada y mezcla suavemente con cuchara.",
        "Refrigera 15 minutos si prefieres consistencia más espesa."
      ],
      benefits: "Batido saciante con bajísima densidad calórica. Aporta antioxidantes, vitamina C y fibra soluble para calmar los antojos dulces.",
      prepTime: "15 min (incluye hidratación chía)",
      tips: ["La chía hidratada se expande en el estómago aumentando la saciedad hasta 4 horas.", "Usa fresas de temporada, son más dulces y aromáticas.", "Puedes usar eritritol en lugar de estevia si no te gusta su regusto."],
      variants: ["Sustituye fresas por arándanos para más antioxidantes.", "Añade 1/4 de aguacate para grasas saludables y cremosidad."]
    },
    {
      id: "smoothie_citrus",
      name: "Citrus Green Energy",
      calories: 130, protein: 3, fat: 1, carbs: 20,
      image: "https://images.unsplash.com/photo-1628557045171-872f2e51921c?auto=format&fit=crop&w=600&q=80",
      tag: "Termogénico",
      ingredients: ["1 rama de Apio picado", "1/2 Pepino pelado", "1 Kiwi", "1 taza de Espinacas", "Zumo de 1 Pomelo"],
      preparation: [
        "Pela el kiwi y el pepino; lava y pica el apio en trozos.",
        "Exprime el pomelo para extraer el zumo fresco.",
        "Vierte el zumo de pomelo en la batidora como base líquida.",
        "Añade kiwi, pepino, apio y espinacas en ese orden.",
        "Bate 50 segundos a velocidad alta. No cueles para conservar toda la fibra."
      ],
      benefits: "Activador metabólico natural. Altamente alcalinizante e hidratante con un gran porcentaje de agua y fibra purificante.",
      prepTime: "5 min",
      tips: ["El pomelo tiene compuestos naringenina que bloquean la lipogénesis.", "Tomar en ayunas potencia el efecto termogénico.", "Si el pomelo es muy amargo, mezcla con media naranja."],
      variants: ["Añade 1/2 limón con jengibre para un potente efecto depurativo.", "Sustituye pomelo por naranja para un sabor más suave y dulce."]
    },
    {
      id: "smoothie_papaya",
      name: "Papaya Cleanse Shake",
      calories: 190, protein: 11, fat: 2, carbs: 26,
      image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80",
      tag: "Digestivo Saciante",
      ingredients: ["1 taza de Papaya fresca", "150g de Yogur natural 0%", "1 cucharada de Salvado de Avena", "150ml de Leche de Almendras"],
      preparation: [
        "Pela la papaya, retira las semillas negras y córtala en cubos.",
        "Introduce la leche de almendras en la batidora como base.",
        "Añade la papaya, yogur y salvado de avena.",
        "Bate 45 segundos a velocidad media-alta hasta obtener textura suave.",
        "Toma a media mañana o como merienda sustituyendo cualquier snack procesado."
      ],
      benefits: "La papaína regula el tránsito intestinal de manera natural, aliviando la pesadez y manteniendo el abdomen plano y desinflamado.",
      prepTime: "5 min",
      tips: ["Las semillas de papaya también son comestibles y tienen efecto antiparasitario.", "El salvado de avena es más soluble que la avena y se integra mejor en batidos.", "Añade canela molida para efecto termogénico extra."],
      variants: ["Sustituye papaya por mango para más dulzor y carotenoides.", "Añade 1 cucharada de psyllium para más fibra soluble."]
    },
    {
      id: "smoothie_matcha",
      name: "Matcha Focus Burner",
      calories: 175, protein: 13, fat: 3, carbs: 18,
      image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
      tag: "Quemagrasas Focus",
      ingredients: ["1 cucharadita de Té Matcha ceremonial", "150g de Yogur Griego 0%", "1/2 taza de Piña picada", "150ml de Agua de Coco", "Chorro de Limón"],
      preparation: [
        "Disuelve primero el matcha en 30ml de agua caliente (no hirviendo, máx 80°C) removiendo con movimientos de zigzag.",
        "Deja enfriar el matcha disuelto 5 minutos.",
        "Combina yogur griego, agua de coco y piña en la batidora.",
        "Añade el matcha disuelto y frío, y el chorro de limón.",
        "Bate 40 segundos. Ideal 30-60 minutos antes de la sesión de entrenamiento."
      ],
      benefits: "La L-teanina y galato de epigalocatequina (EGCG) del matcha disparan la concentración y aceleran el metabolismo basal para quemar grasas.",
      prepTime: "8 min",
      tips: ["Usa matcha de grado ceremonial, no culinario, para máxima calidad.", "La L-teanina del matcha evita el nerviosismo del café.", "Nunca uses agua hirviendo: destruye los antioxidantes del matcha."],
      variants: ["Sustituye piña por mango para un perfil tropical más intenso.", "Añade 1/2 cucharadita de ashwagandha para más efecto adaptógeno."]
    }
  ],
  detox: [
    {
      id: "detox_limon_jengibre",
      name: "Limón & Jengibre Detox",
      calories: 95, protein: 2, fat: 0, carbs: 14,
      image: "https://images.unsplash.com/photo-1622597463832-0b2d1a55fbe8?auto=format&fit=crop&w=600&q=80",
      tag: "Depurativo",
      ingredients: ["Zumo de 2 Limones grandes", "2cm de Jengibre fresco", "1 cucharadita de Cúrcuma", "1 cucharada de Aloe vera en gel", "300ml de Agua tibia", "Pizca de cayena"],
      preparation: [
        "Exprime los limones y reserva el zumo.",
        "Ralla o tritura el jengibre hasta obtener 1 cucharadita de jugo de jengibre.",
        "Mezcla en el vaso el agua tibia (no caliente), zumo de limón y jengibre.",
        "Añade cúrcuma, aloe vera y la pizca de cayena.",
        "Remueve con cuchara y bebe en ayunas antes de cualquier alimento."
      ],
      benefits: "Potente depurativo hepático. Activa la bilis, elimina toxinas, reduce la inflamación y activa el metabolismo desde primera hora.",
      prepTime: "3 min",
      tips: ["Bebe siempre en ayunas para el máximo efecto depurativo.", "La cayena activa la termogénesis y acelera el metabolismo.", "Enjuágate la boca 10 minutos después para proteger el esmalte dental."],
      variants: ["Añade una cucharadita de vinagre de manzana crudo para más acidez digestiva.", "Sustituye cayena por pimienta negra si eres sensible al picante."]
    },
    {
      id: "detox_apio_manzana",
      name: "Celery Apple Cleanse",
      calories: 110, protein: 2, fat: 0, carbs: 18,
      image: "https://images.unsplash.com/photo-1557837903-b6f65e25ef73?auto=format&fit=crop&w=600&q=80",
      tag: "Anti-Retención",
      ingredients: ["3 ramas de Apio verde", "1 Manzana verde", "1/2 Pepino", "Zumo de 1 Limón", "1 taza Espinacas", "250ml Agua"],
      preparation: [
        "Lava y corta el apio, pepino y manzana en trozos.",
        "Exprime el limón y reserva el zumo.",
        "Combina todos los ingredientes en la batidora empezando por el agua.",
        "Bate 60 segundos a velocidad alta.",
        "Cuela si prefieres un batido más ligero o bebe con toda la fibra."
      ],
      benefits: "El apio es uno de los mejores diuréticos naturales. Elimina la retención de líquidos, desinfla el abdomen y purifica el riñón.",
      prepTime: "5 min",
      tips: ["El jugo de apio es uno de los más de moda en salud funcional.", "Bebe en ayunas para máximo efecto diurético.", "Añade hojas de menta fresca para mayor frescor."],
      variants: ["Añade una rama de perejil fresco para potenciar el efecto diurético.", "Sustituye manzana verde por pera para un sabor más dulce."]
    },
    {
      id: "detox_remolacha_zanahoria",
      name: "Beet & Carrot Purifier",
      calories: 145, protein: 3, fat: 1, carbs: 24,
      image: "https://images.unsplash.com/photo-1612392065787-22a89b91b06e?auto=format&fit=crop&w=600&q=80",
      tag: "Hepático",
      ingredients: ["1/2 Remolacha cocida", "2 Zanahorias medianas", "1/2 Manzana", "Zumo de Naranja fresco", "1cm de Jengibre", "200ml Agua"],
      preparation: [
        "Usa remolacha precocida para mayor facilidad y sabor más suave.",
        "Pela las zanahorias y córtalas en rodajas.",
        "Exprime la naranja para obtener zumo fresco.",
        "Combina todos los ingredientes en la batidora con el agua.",
        "Bate 60 segundos. Si queda muy denso, añade más agua o zumo de naranja."
      ],
      benefits: "Los betalaínas de la remolacha protegen el hígado, los carotenoides de la zanahoria refuerzan el sistema inmune y la naranja aporta vitamina C antioxidante.",
      prepTime: "6 min",
      tips: ["La remolacha puede teñir temporalmente la orina de color rosado, es completamente normal.", "Añade una manzana verde para equilibrar el dulzor de la remolacha.", "El betacaroteno de la zanahoria se absorbe mejor con grasa: añade 1 cucharadita de aceite de lino."],
      variants: ["Añade 1/2 limón para más vitamina C y sabor cítrico.", "Sustituye naranja por piña para efecto más diurético."]
    },
    {
      id: "detox_clorofila_verde",
      name: "Chlorophyll Super Detox",
      calories: 120, protein: 4, fat: 1, carbs: 18,
      image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80",
      tag: "Alcalinizante",
      ingredients: ["1 taza Kale fresco", "1/2 taza Perejil fresco", "1/2 Pepino", "Zumo de 1 Lima", "1 cucharadita Spirulina", "250ml Agua de Coco"],
      preparation: [
        "Lava bien el kale y el perejil bajo agua abundante.",
        "Trocea el pepino con piel para más fibra y nutrientes.",
        "Bate primero el kale y el perejil con el agua de coco durante 60 segundos.",
        "Añade el pepino, spirulina y zumo de lima.",
        "Bate 30 segundos más. El color verde intenso indica alta concentración de clorofila."
      ],
      benefits: "La clorofila tiene un efecto desintoxicante único. La spirulina aporta todos los aminoácidos esenciales y es una de las fuentes más densas en proteína vegetal.",
      prepTime: "5 min",
      tips: ["La spirulina tiene un sabor fuerte; empieza con 1/2 cucharadita si es tu primera vez.", "El perejil tiene más vitamina C que la naranja por gramo.", "La lima alcaliniza el organismo a pesar de su sabor ácido."],
      variants: ["Añade media manzana verde para suavizar el sabor intenso del kale.", "Sustituye spirulina por clorella para más clorofila."]
    }
  ],
  energia: [
    {
      id: "energia_platano_espinaca",
      name: "Green Power Energizer",
      calories: 265, protein: 8, fat: 3, carbs: 45,
      image: "https://images.unsplash.com/photo-1471943038711-9dff6a6e7ece?auto=format&fit=crop&w=600&q=80",
      tag: "Pre-Entreno Natural",
      ingredients: ["2 Plátanos maduros", "2 tazas Espinacas", "1 cucharada Mantequilla de Almendras", "250ml Leche de Avena", "1/2 cucharadita Canela", "Hielo"],
      preparation: [
        "Congela uno de los plátanos en rodajas la noche anterior.",
        "Bate las espinacas con la leche de avena primero para mejorar su integración.",
        "Añade los plátanos, mantequilla de almendras, canela y el hielo.",
        "Bate 50 segundos hasta obtener textura completamente suave.",
        "Toma 30-40 minutos antes de entrenar para energía sostenida."
      ],
      benefits: "Los carbohidratos naturales del plátano aportan energía inmediata, el hierro de las espinacas mejora el transporte de oxígeno y la canela estabiliza el azúcar en sangre.",
      prepTime: "5 min",
      tips: ["El plátano congelado hace el batido más frío y denso sin necesidad de hielo extra.", "La canela tiene propiedades insulinomiméticas que mejoran la sensibilidad a la insulina.", "Añade 1 cucharadita de germen de trigo para vitaminas B extra."],
      variants: ["Añade 1 cucharada de semillas de cáñamo para más proteína vegetal.", "Sustituye leche de avena por agua de coco para más electrolitos."]
    },
    {
      id: "energia_maca_chocolate",
      name: "Maca Choco Energy Boost",
      calories: 310, protein: 12, fat: 8, carbs: 42,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
      tag: "Adaptógeno",
      ingredients: ["1 cucharadita de Maca en polvo", "2 cucharadas de Cacao puro", "1 Plátano", "200ml Leche de Almendras", "1 cucharada Crema de Almendras", "1 dátil Medjool"],
      preparation: [
        "Disuelve el cacao y la maca en un poco de leche caliente primero para evitar grumos.",
        "Deja enfriar la mezcla de cacao-maca.",
        "Combina en la batidora el plátano, leche fría, crema de almendras y el dátil sin hueso.",
        "Añade la mezcla de cacao-maca ya fría.",
        "Bate 50 segundos. Toma 45 minutos antes del entrenamiento."
      ],
      benefits: "La maca andina mejora el rendimiento deportivo, la resistencia y los niveles de energía de forma natural sin estimulantes artificiales.",
      prepTime: "7 min",
      tips: ["La maca gelatinizada es más fácil de digerir que la maca cruda.", "Comienza con 1/2 cucharadita de maca si es tu primera vez.", "El dátil aporta hierro y carbohidratos de rápida disponibilidad."],
      variants: ["Añade 1 cucharadita de aceite de coco para grasas de cadena media.", "Sustituye maca por ashwagandha para un perfil adaptógeno diferente."]
    },
    {
      id: "energia_citricos",
      name: "Citrus Burst Pre-Workout",
      calories: 195, protein: 5, fat: 1, carbs: 38,
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80",
      tag: "Vitamina C",
      ingredients: ["Zumo de 2 Naranjas", "1 Kiwi", "1/2 Mango", "Zumo de 1/2 Limón", "1 cucharadita de Miel", "200ml Agua de Coco"],
      preparation: [
        "Exprime las naranjas y el limón para obtener el zumo fresco.",
        "Pela el kiwi y el mango y córtalos en trozos.",
        "Vierte el agua de coco y los zumos cítricos en la batidora.",
        "Añade el kiwi, mango y miel.",
        "Bate 45 segundos. Sirve muy frío con rodajas de naranja como decoración."
      ],
      benefits: "Alto en vitamina C que refuerza el sistema inmune. Los carbohidratos naturales aportan energía rápida y los electrolitos del agua de coco mantienen la hidratación.",
      prepTime: "5 min",
      tips: ["Prepara justo antes de tomar para preservar la vitamina C.", "El agua de coco aporta potasio natural que previene los calambres.", "Añade media cucharadita de espirulina para un aporte de hierro extra."],
      variants: ["Añade jengibre fresco rallado para un toque picante y antiinflamatorio.", "Sustituye mango por papaya para más enzimas digestivas."]
    },
    {
      id: "energia_remolacha_pre",
      name: "Beetroot Performance Blast",
      calories: 170, protein: 4, fat: 1, carbs: 34,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
      tag: "Rendimiento",
      ingredients: ["1 Remolacha cruda mediana", "1 Manzana roja", "Zumo de 1 Naranja", "1cm Jengibre", "200ml Agua fría"],
      preparation: [
        "Pela la remolacha cruda y córtala en cubos (usa guantes para evitar manchas).",
        "Pela la manzana y córtala en trozos.",
        "Bate la remolacha con el agua primero durante 60 segundos.",
        "Añade la manzana, zumo de naranja y jengibre.",
        "Bate 30 segundos más. Toma 90 minutos antes de entrenar."
      ],
      benefits: "Los nitratos de la remolacha aumentan la producción de óxido nítrico, mejorando el flujo sanguíneo y reduciendo el gasto de oxígeno durante el ejercicio hasta en un 16%.",
      prepTime: "6 min",
      tips: ["Los efectos de los nitratos de la remolacha duran 2-3 horas después de tomarla.", "La remolacha cruda tiene más nitratos que la cocida.", "Toma con anticipación suficiente (90 min) para que los nitratos se conviertan en óxido nítrico."],
      variants: ["Añade zumo de granada para más antioxidantes.", "Sustituye manzana por pera para un sabor más suave."]
    }
  ],
  desayuno: [
    {
      id: "desayuno_avena_platano",
      name: "Overnight Oat Smoothie",
      calories: 390, protein: 18, fat: 9, carbs: 55,
      image: "https://images.unsplash.com/photo-1572635148818-ef6fd45eb394?auto=format&fit=crop&w=600&q=80",
      tag: "Desayuno Completo",
      ingredients: ["50g de Avena integral", "1 Plátano", "1 cucharada de Semillas de Lino", "200ml de Leche de Avena", "150g de Yogur griego", "1 cucharadita de Miel"],
      preparation: [
        "La noche anterior: mezcla avena, leche de avena y yogur en un recipiente. Refrigera toda la noche.",
        "Por la mañana, vierte la mezcla de avena en la batidora.",
        "Añade el plátano, semillas de lino y miel.",
        "Bate 45 segundos hasta obtener un smoothie denso pero bebible.",
        "Sirve en un vaso grande con frutas y granola por encima."
      ],
      benefits: "Desayuno completo que aporta proteínas, carbohidratos complejos y grasas saludables para mantener la energía durante toda la mañana sin picos de glucosa.",
      prepTime: "5 min (prep nocturna)",
      tips: ["La avena remojada es más fácil de digerir y libera más nutrientes.", "El lino molido tiene mejor absorción que entero.", "Personaliza con frutas de temporada por encima."],
      variants: ["Añade mantequilla de almendras para un desayuno más calórico.", "Sustituye yogur por kéfir para más probióticos."]
    },
    {
      id: "desayuno_tropical",
      name: "Tropical Morning Blend",
      calories: 280, protein: 9, fat: 4, carbs: 48,
      image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80",
      tag: "Vitamínico",
      ingredients: ["1/2 Mango", "1/2 Papaya", "1 Plátano", "200ml Leche de Coco", "1 cucharadita Cúrcuma", "Zumo de 1 Lima"],
      preparation: [
        "Pela y trocea el mango, papaya y plátano.",
        "Exprime la lima y reserva el zumo.",
        "Combina la leche de coco y las frutas en la batidora.",
        "Añade la cúrcuma y el zumo de lima.",
        "Bate 50 segundos. Sirve en copa alta con semillas de chía espolvoreadas."
      ],
      benefits: "Cóctel de vitaminas A, C y B6. Potencia el sistema inmune, mejora la piel y aporta energía duradera para comenzar el día.",
      prepTime: "5 min",
      tips: ["La cúrcuma da un color dorado precioso al batido tropical.", "La lima añade vitamina C y realza los sabores de las frutas tropicales.", "Usa leche de coco light si quieres reducir las calorías."],
      variants: ["Añade 1 cucharadita de jengibre rallado para un toque picante.", "Sustituye papaya por piña para mayor efecto diurético."]
    },
    {
      id: "desayuno_frutos_rojos",
      name: "Red Berry Morning Power",
      calories: 245, protein: 14, fat: 5, carbs: 35,
      image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
      tag: "Antioxidante",
      ingredients: ["1/2 taza Arándanos", "1/2 taza Frambuesas", "150g Yogur griego", "1 cucharadita Semillas Chía", "200ml Leche de Almendras", "1 cucharadita Miel"],
      preparation: [
        "Si usas frutos rojos congelados, descongélalos parcialmente durante 5 minutos.",
        "Vierte la leche de almendras en la batidora primero.",
        "Añade los frutos rojos, yogur griego y miel.",
        "Agrega las semillas de chía y bate 45 segundos.",
        "Decora con frutos rojos frescos y granola por encima si lo sirves en cuenco."
      ],
      benefits: "Los flavonoides de los frutos rojos son de los antioxidantes más potentes de la naturaleza. Mejoran la memoria, la visión y la salud cardiovascular.",
      prepTime: "5 min",
      tips: ["Los frutos rojos congelados son igual de nutritivos que los frescos y más económicos.", "El yogur griego aporta probióticos que mejoran la microbiota intestinal.", "Añade una pizca de vainilla en pasta para enriquecer el sabor."],
      variants: ["Añade açaí en polvo para multiplicar los antioxidantes.", "Sustituye leche de almendras por leche de coco para un sabor más tropical."]
    },
    {
      id: "desayuno_proteico_canela",
      name: "Cinnamon Protein Breakfast",
      calories: 340, protein: 30, fat: 7, carbs: 38,
      image: "https://images.unsplash.com/photo-1622597463832-0b2d1a55fbe8?auto=format&fit=crop&w=600&q=80",
      tag: "Proteico Mañana",
      ingredients: ["1 scoop Proteína de Vainilla", "150g Yogur Griego", "1 cucharadita Canela", "1/2 Plátano", "100ml Leche de Avena", "1 cucharada Granola"],
      preparation: [
        "Combina el yogur griego con la leche de avena en la batidora.",
        "Añade el plátano, la proteína de vainilla y la canela.",
        "Bate 40 segundos hasta obtener textura suave.",
        "Sirve en cuenco o vaso ancho.",
        "Añade la granola por encima como topping crujiente al servir."
      ],
      benefits: "Desayuno rico en proteína que activa el metabolismo matutino. La canela mejora la sensibilidad a la insulina y estabiliza el azúcar en sangre durante toda la mañana.",
      prepTime: "5 min",
      tips: ["La granola añade textura crujiente y carbohidratos complejos de liberación lenta.", "La canela de Ceilán es de mejor calidad que la cassia.", "Añade 1/2 cucharadita de extracto de vainilla para más aroma."],
      variants: ["Sustituye granola por nueces troceadas para más grasas saludables.", "Añade arándanos frescos para más antioxidantes y color."]
    }
  ],
  postEntreno: [
    {
      id: "post_recuperacion_rapida",
      name: "Express Recovery Shake",
      calories: 325, protein: 35, fat: 5, carbs: 38,
      image: "https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?auto=format&fit=crop&w=600&q=80",
      tag: "Recuperación Rápida",
      ingredients: ["1.5 scoops Proteína de Suero (Aislada)", "1 Plátano", "200ml Leche desnatada", "1 cucharada Miel", "100ml Agua de Coco"],
      preparation: [
        "Prepara este batido ANTES de entrenar para tenerlo listo al terminar.",
        "Combina todos los ingredientes en la batidora en el orden: líquidos primero.",
        "Bate 30 segundos a velocidad alta.",
        "Refrigera durante el entrenamiento si es posible.",
        "Toma en los primeros 20-30 minutos post-entrenamiento."
      ],
      benefits: "La proteína aislada de suero tiene la mayor velocidad de absorción disponible. La miel aporta glucosa de rápida absorción para reponer el glucógeno muscular.",
      prepTime: "3 min",
      tips: ["La ventana anabólica de 30 minutos post-entrenamiento es crítica para la recuperación.", "El agua de coco aporta potasio y sodio perdidos con el sudor.", "La proteína aislada (WPI) es más pura y rápida que el concentrado (WPC)."],
      variants: ["Añade 5g de creatina monohidrato para maximizar la recuperación.", "Añade BCAA en polvo para más aminoácidos de cadena ramificada."]
    },
    {
      id: "post_anti_inflamatorio",
      name: "Anti-Inflammation Recovery",
      calories: 290, protein: 22, fat: 9, carbs: 30,
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80",
      tag: "Anti-Inflamatorio",
      ingredients: ["1 scoop Proteína de Vainilla", "1/2 taza Cerezas congeladas", "1/2 cucharadita Cúrcuma", "1/4 cucharadita Jengibre en polvo", "200ml Leche de Almendras", "1 cucharadita Aceite de Coco"],
      preparation: [
        "Usa cerezas ácidas (Montmorency) congeladas; son las más efectivas para la recuperación.",
        "Combina leche de almendras, cerezas y aceite de coco en la batidora.",
        "Añade cúrcuma y jengibre en polvo.",
        "Agrega la proteína y bate 50 segundos.",
        "Toma en los 30 minutos post-entrenamiento o antes de dormir."
      ],
      benefits: "Las antocianinas de las cerezas son de los antiinflamatorios naturales más potentes estudiados. La cúrcuma y el jengibre potencian este efecto reduciendo el dolor muscular.",
      prepTime: "5 min",
      tips: ["Las cerezas ácidas congeladas son más efectivas que las dulces para la recuperación.", "Añade pimienta negra con la cúrcuma para aumentar su absorción x20.", "El aceite de coco aporta TCM de absorción rápida."],
      variants: ["Sustituye cerezas por arándanos para un perfil diferente de antioxidantes.", "Añade 1 cucharadita de proteína de cáñamo para más variedad de aminoácidos."]
    },
    {
      id: "post_chocolate_cereza",
      name: "Chocolate Cherry Muscle Repair",
      calories: 415, protein: 33, fat: 11, carbs: 44,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
      tag: "Reparación Muscular",
      ingredients: ["1 scoop Proteína de Chocolate", "1/2 taza Cerezas", "1 Plátano", "2 cucharadas Cacao puro", "250ml Leche de Soja", "5 nueces"],
      preparation: [
        "Tritura ligeramente las nueces antes de añadir el resto de ingredientes.",
        "Vierte la leche de soja como base.",
        "Añade el plátano en rodajas, cerezas y cacao puro.",
        "Agrega la proteína de chocolate.",
        "Bate 60 segundos. Especialmente bueno después de sesiones de fuerza intensas."
      ],
      benefits: "Combinación óptima para hipertrofia: proteína de calidad, carbohidratos para reponer glucógeno y grasas saludables de las nueces para la síntesis hormonal.",
      prepTime: "5 min",
      tips: ["El cacao puro contiene teobromina, un estimulante más suave que la cafeína.", "Las nueces aportan omega-3 que reduce la inflamación sistémica.", "La leche de soja tiene el perfil aminoácido más completo de las leches vegetales."],
      variants: ["Añade 1 cucharada de creatina para más rendimiento.", "Sustituye cerezas por arándanos si prefieres un sabor menos ácido."]
    }
  ],
  veganos: [
    {
      id: "vegano_proteina_guisante",
      name: "Pea Protein Green Warrior",
      calories: 295, protein: 27, fat: 6, carbs: 32,
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80",
      tag: "100% Vegano",
      ingredients: ["1 scoop Proteína de Guisante", "2 tazas Espinacas", "1 Plátano", "1 cucharada Semillas de Cáñamo", "250ml Leche de Almendras", "1 cucharadita Spirulina"],
      preparation: [
        "Bate primero las espinacas con la leche de almendras para romper bien las fibras vegetales.",
        "Añade el plátano troceado, proteína de guisante y spirulina.",
        "Agrega las semillas de cáñamo al final.",
        "Bate 60 segundos. Si queda muy espeso, añade agua o más leche.",
        "La spirulina puede oscurecer el color; es completamente normal y señal de calidad."
      ],
      benefits: "Perfil aminoácido completo de origen vegetal. La spirulina aporta hierro biodisponible, vitamina B12 y clorofila, especialmente importante para veganos.",
      prepTime: "5 min",
      tips: ["Las semillas de cáñamo tienen el ratio omega-3/omega-6 más perfecto de la naturaleza.", "La spirulina aporta más hierro por gramo que la carne roja.", "Combina proteína de guisante con arroz para un perfil aminoácido completo."],
      variants: ["Añade 1 cucharada de proteína de arroz integral para complementar los aminoácidos.", "Sustituye spirulina por moringa para más variedad nutricional."]
    },
    {
      id: "vegano_açai",
      name: "Açaí Bowl Smoothie",
      calories: 340, protein: 8, fat: 12, carbs: 48,
      image: "https://images.unsplash.com/photo-1501959915551-4e8d30928317?auto=format&fit=crop&w=600&q=80",
      tag: "Superalimento",
      ingredients: ["100g Açaí congelado (paquete)", "1 Plátano congelado", "1/2 taza Arándanos", "1 cucharada Semillas Chía", "150ml Leche de Coco", "1 cucharadita Miel de Agave"],
      preparation: [
        "Deja descongelar el açaí 3 minutos a temperatura ambiente.",
        "Combina el açaí, plátano congelado y arándanos en la batidora de alta potencia.",
        "Añade la leche de coco poco a poco hasta obtener la textura deseada.",
        "Agrega el agave y las semillas de chía.",
        "Para bowl: usa menos líquido para textura espesa; decora con granola, frutas y semillas."
      ],
      benefits: "El açaí tiene el mayor índice ORAC de cualquier fruta: más antioxidantes que los arándanos, moras y frambuesas juntos. Protege las células del estrés oxidativo.",
      prepTime: "5 min",
      tips: ["El açaí debe estar casi congelado al batir para mantener la textura.", "Para un bowl perfecto, usa mínimo líquido y sirve inmediatamente.", "El agave tiene menor índice glucémico que el azúcar convencional."],
      variants: ["Añade proteína de guisante para un açaí bowl post-entreno.", "Agrega mantequilla de almendras como topping para más calorías."]
    },
    {
      id: "vegano_chocolate_aguacate",
      name: "Avocado Choco Vegan Shake",
      calories: 385, protein: 12, fat: 20, carbs: 38,
      image: "https://images.unsplash.com/photo-1481671703460-040cb8a2d909?auto=format&fit=crop&w=600&q=80",
      tag: "Grasas Saludables",
      ingredients: ["1/2 Aguacate maduro", "3 cucharadas Cacao puro", "1 Plátano congelado", "1 cucharadita Esencia de Vainilla", "200ml Leche de Avena", "1 cucharadita Sirope de Arce"],
      preparation: [
        "Asegúrate que el aguacate esté perfectamente maduro (cede ligeramente al presionar).",
        "Retira el hueso y extrae la pulpa del aguacate con una cuchara.",
        "Combina aguacate, plátano congelado y leche de avena en la batidora.",
        "Añade el cacao, vainilla y sirope de arce.",
        "Bate 60 segundos hasta obtener una textura increíblemente cremosa, tipo mousse de chocolate."
      ],
      benefits: "Las grasas monoinsaturadas del aguacate son antiinflamatorias y mejoran la absorción de vitaminas liposolubles. El cacao puro aporta magnesio y hierro.",
      prepTime: "5 min",
      tips: ["Este batido tiene la textura más cremosa de todos los veganos.", "El aguacate no tiene sabor fuerte en el batido, solo aporta cremosidad.", "El cacao puro (no el cacao en polvo procesado) conserva todos los polifenoles."],
      variants: ["Añade 1 cucharadita de maca para un perfil adaptógeno.", "Sustituye sirope de arce por dátiles para un dulzor más natural."]
    }
  ],
  ricosEnFibra: [
    {
      id: "fibra_kiwi_avena",
      name: "Kiwi Oat Fiber Blend",
      calories: 240, protein: 10, fat: 4, carbs: 42,
      image: "https://images.unsplash.com/photo-1616840388998-a514b565a0c3?auto=format&fit=crop&w=600&q=80",
      tag: "Digestivo",
      ingredients: ["2 Kiwis verdes", "40g Avena", "1 cucharada Psyllium en polvo", "150g Yogur griego", "150ml Leche de Almendras", "Menta fresca"],
      preparation: [
        "Pela los kiwis y córtalos en cuartos.",
        "Hidrata la avena 3 minutos en la leche de almendras.",
        "Combina kiwis, avena hidratada, yogur y psyllium en la batidora.",
        "Añade las hojas de menta fresca.",
        "Bate 45 segundos. Ideal tomarlo 30 minutos antes del desayuno."
      ],
      benefits: "El psyllium es la fibra soluble más estudiada para mejorar el tránsito intestinal. Los kiwis contienen actinidina, una enzima única que mejora la digestión de las proteínas.",
      prepTime: "8 min",
      tips: ["El psyllium debe tomarse con abundante agua.", "Los kiwis verdes (Gold kiwi) tienen más vitamina C.", "La menta fresca alivia los espasmos intestinales."],
      variants: ["Sustituye psyllium por semillas de lino molidas.", "Añade una cucharada de chucrut para más probióticos."]
    },
    {
      id: "fibra_ciruela_manzana",
      name: "Plum Apple Gut Health",
      calories: 185, protein: 5, fat: 1, carbs: 38,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
      tag: "Regulador",
      ingredients: ["4 Ciruelas maduras sin hueso", "1 Manzana roja", "1 cucharadita Canela", "1 cucharada Semillas Lino molidas", "200ml Agua de Coco"],
      preparation: [
        "Lava, deshuesa y trocea las ciruelas.",
        "Pela y trocea la manzana.",
        "Combina agua de coco, manzana y ciruelas en la batidora.",
        "Añade canela y semillas de lino molidas.",
        "Bate 50 segundos. Ideal como desayuno o antes de la primera comida."
      ],
      benefits: "Las ciruelas contienen sorbitol y ácido isatínico que estimulan el peristaltismo de forma natural. La pectina de la manzana es prebiótica y alimenta la microbiota intestinal.",
      prepTime: "5 min",
      tips: ["Las semillas de lino molidas tienen mejor absorción que las enteras.", "La canela regula los niveles de azúcar en sangre.", "Añade jengibre rallado para más efecto digestivo."],
      variants: ["Sustituye ciruelas por higos secos hidratados para más fibra.", "Añade 1 cucharada de aloe vera para más efecto antiinflamatorio intestinal."]
    },
    {
      id: "fibra_pera_espinaca",
      name: "Pear Spinach Fiber Boost",
      calories: 160, protein: 4, fat: 1, carbs: 32,
      image: "https://images.unsplash.com/photo-1551023928-3f5c50e2afe2?auto=format&fit=crop&w=600&q=80",
      tag: "Alto en Fibra",
      ingredients: ["2 Peras maduras", "1 taza Espinacas", "1 cucharada Semillas de Chía", "1 cucharadita Jengibre", "200ml Agua de Coco"],
      preparation: [
        "Lava y trocea las peras sin pelar para aprovechar la pectina de la piel.",
        "Introduce el agua de coco como base líquida.",
        "Añade las espinacas y bate 30 segundos para romper las fibras.",
        "Agrega la pera, chía y jengibre.",
        "Bate 40 segundos más. Toma con el estómago vacío por la mañana."
      ],
      benefits: "La pera con piel aporta pectina y fructooligosacáridos prebióticos. La chía forma un gel que ralentiza la absorción de azúcares y aumenta la saciedad.",
      prepTime: "5 min",
      tips: ["No peles la pera para conservar los polifenoles de la piel.", "Hidrata la chía 10 minutos antes para mayor efectividad.", "El jengibre mejora la motilidad intestinal de forma natural."],
      variants: ["Sustituye pera por manzana para un sabor más ácido.", "Añade 1 cucharadita de psyllium para multiplicar el efecto prebiótico."]
    }
  ],
  smoothies: [
    {
      id: "smoothie_cafe_helado",
      name: "Iced Coffee Protein Smoothie",
      calories: 290, protein: 24, fat: 7, carbs: 28,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
      tag: "Café Funcional",
      ingredients: ["200ml Café Frío preparado", "1 scoop Proteína de Vainilla", "150ml Leche de Almendras", "1/2 Plátano congelado", "Hielo abundante", "1 cucharadita Cacao"],
      preparation: [
        "Prepara el café la noche anterior y refrigéralo.",
        "Combina el café frío, leche de almendras y hielo en la batidora.",
        "Añade el plátano congelado, proteína y cacao.",
        "Bate 40 segundos hasta obtener textura de café frappé.",
        "Sirve en vaso grande con pajita. Decora con cacao espolvoreado."
      ],
      benefits: "La cafeína del café mejora el rendimiento deportivo hasta en un 12%. La proteína complementa el café para un desayuno o pre-entreno energizante.",
      prepTime: "5 min",
      tips: ["El café frío (cold brew) tiene menos acidez que el caliente.", "Ajusta la cantidad de café según tu tolerancia a la cafeína.", "Añade 1 cucharadita de aceite MCT para mantener la energía más tiempo."],
      variants: ["Sustituye café por té verde para un estímulo más suave.", "Añade extracto de vainilla natural para un sabor más intenso."]
    },
    {
      id: "smoothie_piña_coco_lima",
      name: "Piña Colada Fitness",
      calories: 230, protein: 6, fat: 8, carbs: 35,
      image: "https://images.unsplash.com/photo-1505252586556-445054ef2be3?auto=format&fit=crop&w=600&q=80",
      tag: "Tropical Premium",
      ingredients: ["1 taza Piña fresca", "200ml Leche de Coco", "Zumo de 1 Lima", "1/2 Plátano", "1 cucharada Coco rallado", "Hielo"],
      preparation: [
        "Pela y trocea la piña en trozos.",
        "Exprime la lima y reserva el zumo.",
        "Combina la leche de coco, piña, plátano y hielo en la batidora.",
        "Añade el zumo de lima y el coco rallado.",
        "Bate 50 segundos. Sirve en vaso de cóctel decorado con coco rallado y rodaja de piña."
      ],
      benefits: "Hidratación tropical con electrolitos naturales. La bromelina de la piña reduce la inflamación post-entrenamiento y mejora la digestión.",
      prepTime: "5 min",
      tips: ["Usa leche de coco entera para mayor cremosidad y sabor.", "La lima añade vitamina C y un frescor cítrico que equilibra el dulzor.", "Congela la piña en cubos para una versión más fría y espesa."],
      variants: ["Añade 1 scoop de proteína de vainilla para un piña colada protein shake.", "Sustituye plátano por mango para un smoothie tropical diferente."]
    },
    {
      id: "smoothie_melocoton_vainilla",
      name: "Peach Vanilla Dream",
      calories: 210, protein: 9, fat: 3, carbs: 36,
      image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80",
      tag: "Verano",
      ingredients: ["2 Melocotones maduros", "150g Yogur vainilla 0%", "1 cucharadita Esencia Vainilla", "150ml Leche de Almendras", "Hielo", "Estevia opcional"],
      preparation: [
        "Lava los melocotones y quita el hueso. No es necesario pelarlos si son orgánicos.",
        "Combina melocotones, yogur de vainilla y leche de almendras.",
        "Añade la esencia de vainilla y el hielo.",
        "Bate 45 segundos hasta obtener una textura cremosa de color melocotón.",
        "Prueba la dulzura y añade estevia si es necesario."
      ],
      benefits: "Los melocotones son ricos en niacina (B3) que mejora el metabolismo energético. La vainilla tiene efecto calmante sobre el sistema nervioso.",
      prepTime: "5 min",
      tips: ["Usa melocotones de temporada para el sabor más intenso.", "Los melocotones congelados funcionan perfectamente fuera de temporada.", "La esencia de vainilla pura (no imitación) marca la diferencia en el sabor."],
      variants: ["Sustituye melocotones por nectarinas o albaricoques.", "Añade 1 cucharada de proteína de vainilla para un batido más proteico."]
    }
  ],
  conFrutas: [
    {
      id: "frutas_melon_naranja",
      name: "Melon Orange Sunrise",
      calories: 155, protein: 3, fat: 1, carbs: 30,
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
      tag: "Hidratante",
      ingredients: ["2 tazas Melón Cantalupo", "Zumo de 2 Naranjas", "1/2 Lima", "1 cucharada Miel", "200ml Agua de Coco"],
      preparation: [
        "Retira las semillas del melón, pela y corta en cubos.",
        "Exprime las naranjas y la lima.",
        "Combina el agua de coco y los zumos en la batidora.",
        "Añade el melón y la miel.",
        "Bate 40 segundos. Sirve muy frío, es perfecto para verano."
      ],
      benefits: "El melón es 90% agua, ideal para hidratación intensa. Alto en vitaminas A y C que protegen la piel del sol y mejoran la visión.",
      prepTime: "5 min",
      tips: ["Congela el melón en dados para un smoothie más frío y espeso.", "El cantalupo tiene más betacarotenos que otros tipos de melón.", "Añade menta fresca para un toque refrescante extra."],
      variants: ["Sustituye melón por sandía para más hidratación y licopeno.", "Añade jengibre rallado para un toque picante."]
    },
    {
      id: "frutas_cereza_limon",
      name: "Cherry Lemon Blast",
      calories: 175, protein: 4, fat: 2, carbs: 34,
      image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=600&q=80",
      tag: "Anti-Oxidante",
      ingredients: ["1 taza Cerezas sin hueso", "1/2 Remolacha cocida pequeña", "Zumo 1 Limón", "1 cucharada Miel", "200ml Agua", "Hielo"],
      preparation: [
        "Descongela las cerezas si son congeladas.",
        "Ralla o corta la remolacha en trozos pequeños.",
        "Combina agua, cerezas, remolacha y zumo de limón.",
        "Añade la miel.",
        "Bate 60 segundos. El color rojo intenso es espectacular."
      ],
      benefits: "Las cerezas contienen antocianinas que reducen el ácido úrico, combaten la gota y mejoran la calidad del sueño por su contenido en melatonina natural.",
      prepTime: "5 min",
      tips: ["Las cerezas ácidas tienen más antocianinas que las dulces.", "La remolacha aumenta la resistencia deportiva por sus nitratos.", "Añade una cucharada de aceite de coco para mejorar la absorción de betalaínas."],
      variants: ["Sustituye remolacha por zanahoria para un sabor más suave.", "Añade 1 cucharadita de tarta de cerezas en extracto para más sabor."]
    },
    {
      id: "frutas_mango_maracuya",
      name: "Mango Passion Smoothie",
      calories: 220, protein: 4, fat: 2, carbs: 45,
      image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80",
      tag: "Tropical",
      ingredients: ["1 Mango maduro", "Pulpa de 2 Maracuyás", "1/2 Naranja", "1 cucharadita Miel de Agave", "150ml Agua de Coco"],
      preparation: [
        "Pela el mango y córtalo en cubos, desechando el hueso.",
        "Corta los maracuyás por la mitad y extrae la pulpa con cuchara.",
        "Exprime la media naranja.",
        "Combina agua de coco, mango y zumo de naranja en la batidora.",
        "Añade la pulpa de maracuyá y el agave. Bate 45 segundos."
      ],
      benefits: "El maracuyá es extraordinariamente rico en vitamina A, C y potasio. Sus alcaloides naturales tienen efecto calmante y mejoran la calidad del sueño.",
      prepTime: "5 min",
      tips: ["El maracuyá debe estar arrugado cuando está bien maduro.", "No cueles la pulpa del maracuyá para aprovechar sus semillas ricas en fibra.", "Congela el mango para una textura más densa y fría."],
      variants: ["Añade yogur griego para más proteína y cremosidad.", "Sustituye maracuyá por kiwi para un sabor más ácido."]
    }
  ],
  conVerduras: [
    {
      id: "verduras_pepino_menta",
      name: "Cucumber Mint Refresh",
      calories: 85, protein: 2, fat: 0, carbs: 14,
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80",
      tag: "Ultra Refrescante",
      ingredients: ["1 Pepino grande", "1 puñado Menta fresca", "Zumo de 1 Lima", "1 cucharadita Miel", "300ml Agua fría", "Hielo abundante"],
      preparation: [
        "Pela el pepino y córtalo en rodajas.",
        "Exprime la lima y reserva el zumo.",
        "Combina el agua, pepino, menta y lima en la batidora.",
        "Añade la miel y el hielo abundante.",
        "Bate 45 segundos. Es el batido más refrescante para días calurosos."
      ],
      benefits: "El pepino es 96% agua y contiene silicio que mejora la piel y el tejido conectivo. La menta tiene propiedades digestivas y reduce el apetito.",
      prepTime: "3 min",
      tips: ["Usa pepino inglés (sin semillas) para una textura más suave.", "La menta fresca es infinitamente más aromática que la seca.", "Añade rodajas de pepino y menta al vaso para efecto spa visual."],
      variants: ["Añade 1/2 manzana verde para un toque de dulzor.", "Sustituye menta por albahaca para un perfil herbal diferente."]
    },
    {
      id: "verduras_zanahoria_naranja",
      name: "Carrot Orange Glow",
      calories: 165, protein: 3, fat: 1, carbs: 32,
      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80",
      tag: "Vitamina A",
      ingredients: ["3 Zanahorias medianas", "Zumo de 2 Naranjas", "1cm Jengibre", "1/4 cucharadita Cúrcuma", "200ml Agua", "Pizca de pimienta negra"],
      preparation: [
        "Pela las zanahorias y córtalas en rodajas para facilitar el batido.",
        "Exprime las naranjas y reserva el zumo.",
        "Combina agua y zanahoria en la batidora durante 60 segundos.",
        "Añade zumo de naranja, jengibre, cúrcuma y pimienta.",
        "Bate otros 30 segundos. Cuela si quieres textura más fina."
      ],
      benefits: "Un vaso de este batido aporta 300% de la CDR de vitamina A. Los carotenoides mejoran la visión, la piel y el sistema inmune de forma dramática.",
      prepTime: "5 min",
      tips: ["La pimienta negra aumenta la absorción de betacarotenos y curcumina.", "Usa zanahoria cruda para más vitaminas que la cocida.", "El color naranja brillante indica alta concentración de betacarotenos."],
      variants: ["Añade 1/2 manzana para más dulzor y fibra.", "Sustituye naranja por mango para un perfil tropical."]
    },
    {
      id: "verduras_kale_manzana",
      name: "Kale Apple Superfood",
      calories: 145, protein: 5, fat: 2, carbs: 25,
      image: "https://images.unsplash.com/photo-1551023928-3f5c50e2afe2?auto=format&fit=crop&w=600&q=80",
      tag: "Superalimento",
      ingredients: ["2 tazas Kale (col rizada)", "1 Manzana verde", "1/2 Pera", "Zumo de 1 Limón", "1 cucharadita Miel", "250ml Agua fría"],
      preparation: [
        "Lava bien el kale y retira los tallos más gruesos que son más amargos.",
        "Lava y trocea la manzana y la pera sin pelar para conservar la pectina.",
        "Bate el kale con el agua durante 60 segundos para romper bien las fibras.",
        "Añade manzana, pera, zumo de limón y miel.",
        "Bate 30 segundos más hasta obtener textura suave."
      ],
      benefits: "El kale es uno de los alimentos más densos en nutrientes del planeta. Aporta vitaminas K, A, C, calcio, hierro y potentes glucosinolatos anticancerígenos.",
      prepTime: "6 min",
      tips: ["Masajea el kale con limón durante 2 minutos antes de batir para reducir el amargor.", "La pera añade dulzor natural que compensa el amargor del kale.", "El limón preserva las vitaminas del kale que pueden oxidarse."],
      variants: ["Añade 1/2 aguacate para más grasas saludables y cremosidad.", "Sustituye pera por mango para un perfil tropical más dulce."]
    }
  ],
  recuperacion: [
    {
      id: "recuperacion_cereza_remol",
      name: "Beet Cherry Recovery Pro",
      calories: 210, protein: 5, fat: 2, carbs: 42,
      image: "https://images.unsplash.com/photo-1612392065787-22a89b91b06e?auto=format&fit=crop&w=600&q=80",
      tag: "Rendimiento",
      ingredients: ["1/2 Remolacha cocida", "1 taza Cerezas ácidas congeladas", "200ml Zumo de Granada", "1 cucharadita Miel", "200ml Agua", "Hielo"],
      preparation: [
        "Usa cerezas ácidas (Montmorency) congeladas, son las más estudiadas para la recuperación.",
        "Combina el zumo de granada con el agua en la batidora.",
        "Añade la remolacha en trozos, cerezas congeladas y miel.",
        "Bate 60 segundos. El color rojo rubí es espectacular.",
        "Ideal tomarlo en los 30 minutos post-entrenamiento o antes de dormir."
      ],
      benefits: "La granada es el superalimento con mayor efecto sobre la recuperación muscular documentado. Los nitratos de la remolacha mejoran la eficiencia energética celular.",
      prepTime: "5 min",
      tips: ["El zumo de granada 100% sin azúcar es uno de los más antioxidantes.", "Las cerezas ácidas congeladas son tan efectivas como las frescas.", "Este batido también mejora la calidad del sueño por la melatonina de las cerezas."],
      variants: ["Añade 5g de glutamina en polvo para más reparación muscular.", "Sustituye zumo de granada por zumo de remolacha puro para más nitratos."]
    },
    {
      id: "recuperacion_salmon_vegetal",
      name: "Omega Recovery Blend",
      calories: 280, protein: 15, fat: 12, carbs: 28,
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80",
      tag: "Omega-3",
      ingredients: ["1 cucharada Semillas de Lino molidas", "1 cucharada Semillas de Chía", "1/2 Aguacate", "1 Plátano", "200ml Leche de Almendras", "1 cucharadita Miel"],
      preparation: [
        "Muele las semillas de lino si no las tienes ya molidas para maximizar la absorción de omega-3.",
        "Combina leche de almendras y plátano en la batidora.",
        "Añade el aguacate, semillas de lino y chía.",
        "Agrega la miel y bate 50 segundos.",
        "Puedes tomarlo antes de dormir para recuperación nocturna."
      ],
      benefits: "Las semillas de lino y chía aportan el mejor ratio omega-3/omega-6 vegetal. El aguacate proporciona grasas antiinflamatorias que reducen el daño muscular.",
      prepTime: "5 min",
      tips: ["El lino molido se absorbe 10x mejor que el entero.", "Refrigera las semillas de lino molidas para evitar oxidación.", "Combina con proteína de suero para un batido de recuperación completo."],
      variants: ["Añade 1 cucharada de aceite de lino para más omega-3.", "Sustituye plátano por mango para un sabor diferente."]
    },
    {
      id: "recuperacion_granada_jengibre",
      name: "Pomegranate Ginger Restore",
      calories: 195, protein: 3, fat: 1, carbs: 40,
      image: "https://images.unsplash.com/photo-1612392065787-22a89b91b06e?auto=format&fit=crop&w=600&q=80",
      tag: "Anti-Dolor Muscular",
      ingredients: ["200ml Zumo de Granada puro", "1 trozo Jengibre fresco (2cm)", "1/2 cucharadita Cúrcuma", "1 cucharada Miel cruda", "150ml Agua de Coco"],
      preparation: [
        "Si usas granada fresca, extrae los granos y licúalos primero.",
        "Ralla el jengibre fresco para extraer más jugo.",
        "Combina el zumo de granada y agua de coco en la batidora.",
        "Añade jengibre rallado, cúrcuma y miel.",
        "Bate 30 segundos. Cuela si no te gusta la textura fibrosa del jengibre."
      ],
      benefits: "La granada reduce el dolor muscular post-entrenamiento hasta en un 25% según estudios. Los electrolitos del agua de coco reponen los minerales perdidos en el sudor.",
      prepTime: "5 min",
      tips: ["Elige zumo de granada 100% sin azúcar añadida.", "El jengibre rallado fresco tiene más gingerol activo que el polvo.", "Toma inmediatamente después de entrenar para máximo efecto."],
      variants: ["Añade 1/2 remolacha para más nitratos y color.", "Sustituye agua de coco por agua electrolítica para más minerales."]
    }
  ],
  masaMuscular: [
    {
      id: "masa_gainer_clasico",
      name: "Classic Mass Gainer Shake",
      calories: 650, protein: 45, fat: 18, carbs: 78,
      image: "https://images.unsplash.com/photo-1544787219-7f192ffc345a?auto=format&fit=crop&w=600&q=80",
      tag: "Hipercalórico",
      ingredients: ["2 scoops Proteína de Vainilla", "3 Plátanos", "4 cucharadas Avena", "2 cucharadas Crema de Cacahuete", "400ml Leche entera", "2 cucharadas Aceite de Coco"],
      preparation: [
        "Este batido está diseñado para ser tomado ADEMÁS de las comidas habituales.",
        "Hidrata la avena 5 minutos en 100ml de leche.",
        "Combina toda la leche, plátanos, crema de cacahuete y aceite de coco en la batidora.",
        "Añade la avena hidratada y la proteína.",
        "Bate 60 segundos a velocidad alta. Divide en 2 tomas si es difícil tomarlo todo de una vez."
      ],
      benefits: "Más de 650 calorías densas en nutrientes. Ideal para hardgainers o personas con metabolismo muy rápido que necesitan un superávit calórico significativo.",
      prepTime: "8 min",
      tips: ["Toma la mitad pre-entrenamiento y la mitad post para distribuir los nutrientes.", "El aceite de coco aporta TCM que se metabolizan directamente como energía.", "Si te resulta muy denso, divídelo en 2 vasos a lo largo del día."],
      variants: ["Añade 1 cucharadita de miel para más carbohidratos simples.", "Sustituye leche entera por leche de avena para versión vegana."]
    },
    {
      id: "masa_nocturno",
      name: "Nighttime Muscle Builder",
      calories: 380, protein: 36, fat: 9, carbs: 30,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80",
      tag: "Pre-Sueño",
      ingredients: ["1 scoop Caseína en polvo (vainilla)", "150g Queso Cottage desnatado", "1 cucharada Mantequilla Almendras", "150ml Leche desnatada", "1/2 cucharadita Canela"],
      preparation: [
        "Combina la leche desnatada con el queso cottage en la batidora.",
        "Añade la caseína en polvo y la mantequilla de almendras.",
        "Agrega la canela para potenciar el metabolismo nocturno.",
        "Bate 50 segundos hasta obtener una textura densa y cremosa.",
        "Toma 30-45 minutos antes de dormir para aprovechar la síntesis proteica nocturna."
      ],
      benefits: "La caseína y el queso cottage liberan proteínas de forma lenta durante 6-8 horas mientras duermes, maximizando la recuperación y síntesis muscular nocturna.",
      prepTime: "4 min",
      tips: ["La caseína micelar es mejor que el caseinato de calcio para absorción nocturna.", "El queso cottage tiene un perfil aminoácido excelente con mucha leucina.", "La canela antes de dormir mejora la sensibilidad a la insulina."],
      variants: ["Añade 1 cucharadita de extracto de cereza para mejorar el sueño.", "Sustituye caseína por proteína de guisante para versión vegana."]
    },
    {
      id: "masa_almendras_quinoa",
      name: "Quinoa Almond Bulk Shake",
      calories: 520, protein: 32, fat: 14, carbs: 62,
      image: "https://images.unsplash.com/photo-1481671703460-040cb8a2d909?auto=format&fit=crop&w=600&q=80",
      tag: "Superproteínas",
      ingredients: ["50g Quinoa cocida y fría", "1 scoop Proteína de Vainilla", "3 cucharadas Mantequilla de Almendras", "2 Plátanos", "300ml Leche entera", "1 cucharada Miel"],
      preparation: [
        "Cuece la quinoa la noche anterior y refrigérala para tenerla lista.",
        "Combina la leche, plátanos y mantequilla de almendras en la batidora.",
        "Añade la quinoa fría, proteína y miel.",
        "Bate 75 segundos a velocidad alta para integrar bien la quinoa.",
        "La textura será más espesa y nutritiva que un batido convencional."
      ],
      benefits: "La quinoa es la única fuente vegetal con todos los aminoácidos esenciales, complementando perfectamente el perfil de la proteína de suero. Batido excepcionalmente completo.",
      prepTime: "8 min",
      tips: ["La quinoa le da una textura única que necesita una buena batidora.", "Cocina la quinoa en caldo de pollo para más sabor.", "Este batido sustituye a una comida completa post-entrenamiento."],
      variants: ["Sustituye quinoa por trigo sarraceno cocido para un sabor diferente.", "Añade açaí en polvo para más antioxidantes."]
    }
  ],
  perderGrasa: [
    {
      id: "grasa_termogenico_intenso",
      name: "Thermogenic Fat Burner",
      calories: 140, protein: 8, fat: 2, carbs: 20,
      image: "https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?auto=format&fit=crop&w=600&q=80",
      tag: "Quemagrasas",
      ingredients: ["1 cucharadita Té Verde Matcha", "1 cucharadita Jengibre rallado", "Zumo de 1 Limón", "Pizca de Cayena molida", "1 cucharadita Canela", "200ml Agua caliente (80°C)", "1 cucharadita Miel"],
      preparation: [
        "Calienta el agua a 80°C (no hirviendo para preservar los catequinas del matcha).",
        "Disuelve el matcha en el agua caliente usando un batidor de bambú o tenedor.",
        "Añade jengibre rallado, canela, cayena y zumo de limón.",
        "Agrega la miel y remueve bien hasta disolver.",
        "Bebe caliente por la mañana en ayunas para máximo efecto termogénico."
      ],
      benefits: "Combinación sinérgica de 5 activadores metabólicos naturales. El EGCG del matcha, la capsaicina de la cayena y la gingerol del jengibre elevan la termogénesis de forma notable.",
      prepTime: "5 min",
      tips: ["La temperatura exacta del agua es crítica para preservar las catequinas del matcha.", "Comienza con poca cayena e incrementa gradualmente tu tolerancia.", "Toma en ayunas para potenciar al máximo el efecto quemagrasa."],
      variants: ["Añade 1 cucharadita de vinagre de manzana sin filtrar para más acidez.", "Sustituye matcha por té oolong para un perfil termogénico diferente."]
    },
    {
      id: "grasa_proteina_baja_cal",
      name: "High Protein Low Cal Shake",
      calories: 185, protein: 30, fat: 2, carbs: 12,
      image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80",
      tag: "Déficit Calórico",
      ingredients: ["1.5 scoops Proteína Isolada (0 grasa)", "150g Yogur Griego 0%", "150ml Agua", "1/2 taza Fresas", "Estevia", "Hielo"],
      preparation: [
        "Combina el agua fría y el yogur en la batidora.",
        "Añade las fresas lavadas y la proteína isolada.",
        "Agrega estevia al gusto y abundante hielo.",
        "Bate 40 segundos. Debe quedar denso y frío.",
        "Toma después del entrenamiento para preservar el músculo en déficit calórico."
      ],
      benefits: "Máxima saciedad con mínimas calorías. La proteína aislada tiene mínima grasa y azúcar. El yogur griego aporta caseína para saciedad prolongada.",
      prepTime: "3 min",
      tips: ["La proteína isolada (WPI) es más pura y baja en calorías que el concentrado.", "El hielo abundante hace el batido más voluminoso sin añadir calorías.", "Añade canela para mejorar la sensibilidad a la insulina."],
      variants: ["Sustituye fresas por arándanos para más antioxidantes con las mismas calorías.", "Añade una cucharada de psyllium para más fibra y saciedad."]
    },
    {
      id: "grasa_sandía_lima",
      name: "Watermelon Lime Slimmer",
      calories: 115, protein: 2, fat: 0, carbs: 26,
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
      tag: "Ultra Bajo en Cal",
      ingredients: ["3 tazas Sandía sin semillas", "Zumo de 2 Limas", "1 puñado Menta fresca", "200ml Agua de Coco", "Hielo", "Pizca de sal marina"],
      preparation: [
        "Corta la sandía en cubos, retirando todas las semillas.",
        "Exprime las limas y reserva el zumo.",
        "Combina sandía, agua de coco y zumo de lima en la batidora.",
        "Añade la menta fresca, una pizca de sal y el hielo.",
        "Bate 45 segundos. Es el batido más hidratante de todos."
      ],
      benefits: "La sandía es 92% agua con apenas calorías. La citrulina que contiene mejora el flujo sanguíneo y reduce la fatiga muscular de forma natural.",
      prepTime: "5 min",
      tips: ["La sandía congelada da una textura tipo granizado sin calorías extra.", "La pizca de sal marina repone los electrolitos perdidos al sudar.", "El zumo de lima fresco es imprescindible; evita el embotellado."],
      variants: ["Añade 1 cucharadita de chía para más fibra y saciedad.", "Sustituye lima por limón para un sabor más intenso."]
    }
  ],
  vegano: [
    {
      id: "vegano_platano_espinaca",
      name: "Green Vegan Power",
      calories: 245, protein: 8, fat: 4, carbs: 42,
      image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80",
      tag: "100% Vegano",
      ingredients: ["2 Plátanos maduros", "2 tazas Espinacas", "1 cucharada Mantequilla de Almendras", "250ml Leche de Avena", "1/2 cucharadita Canela", "1 cucharada Semillas Cáñamo"],
      preparation: [
        "Congela un plátano en rodajas la noche anterior para textura cremosa.",
        "Bate primero las espinacas con la leche de avena durante 60 segundos.",
        "Añade los plátanos, mantequilla de almendras, canela y semillas de cáñamo.",
        "Bate 50 segundos hasta textura completamente suave.",
        "Sirve frío. Ideal pre o post-entrenamiento vegano."
      ],
      benefits: "Proteína vegetal completa de las semillas de cáñamo combinada con el hierro de las espinacas y la energía natural del plátano.",
      prepTime: "5 min",
      tips: ["Las semillas de cáñamo aportan los 9 aminoácidos esenciales.", "La leche de avena casera es más económica y sin aditivos.", "El plátano congelado sustituye el hielo sin diluir el sabor."],
      variants: ["Sustituye espinacas por kale para más vitamina K.", "Añade proteína de guisante en polvo para más proteína."]
    },
    {
      id: "vegano_acai_coco",
      name: "Açaí Coconut Bowl Shake",
      calories: 320, protein: 7, fat: 14, carbs: 44,
      image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80",
      tag: "Superalimento Vegano",
      ingredients: ["100g Pulpa de Açaí congelada", "200ml Leche de Coco sin azúcar", "1 Plátano", "1 cucharada Semillas Chía", "1 cucharadita Miel de Agave", "Granola (topping)"],
      preparation: [
        "Descongela ligeramente la pulpa de açaí (5 minutos a temperatura ambiente).",
        "Combina leche de coco, açaí y plátano en la batidora.",
        "Bate 45 segundos hasta una textura densa y cremosa de color violeta.",
        "Añade agave y chía; mezcla 5 segundos.",
        "Sirve en cuenco con granola, frutas y semillas como topping."
      ],
      benefits: "El açaí tiene uno de los niveles más altos de antioxidantes de cualquier fruta. Los ácidos grasos del coco aportan energía rápida de cadena media.",
      prepTime: "5 min",
      tips: ["El açaí congelado es igual de nutritivo que el fresco.", "La leche de coco sin azúcar es más ligera.", "La granola añade textura crujiente sin perder la esencia vegana."],
      variants: ["Usa leche de almendras para menos calorías.", "Añade espirulina para un boost de proteína vegetal extra."]
    },
    {
      id: "vegano_mango_curcuma",
      name: "Mango Turmeric Vegan Glow",
      calories: 210, protein: 5, fat: 3, carbs: 40,
      image: "https://images.unsplash.com/photo-1623065422902-30a2ad299bf4?auto=format&fit=crop&w=600&q=80",
      tag: "Anti-Inflamatorio Vegano",
      ingredients: ["1 Mango maduro grande", "1/2 cucharadita Cúrcuma", "1cm Jengibre fresco", "250ml Agua de Coco", "Zumo de 1 Lima", "Pizca de pimienta negra"],
      preparation: [
        "Pela el mango y córtalo en cubos; congélalos 1 hora para un batido más frío.",
        "Ralla el jengibre fresco y exprime la lima.",
        "Combina agua de coco, mango y jengibre en la batidora.",
        "Añade cúrcuma, zumo de lima y pimienta negra.",
        "Bate 50 segundos. El color dorado-naranja indica calidad."
      ],
      benefits: "La curcumina de la cúrcuma es el antiinflamatorio natural más potente. La pimienta negra multiplica su absorción. Ideal para reducir el dolor post-entrenamiento.",
      prepTime: "5 min",
      tips: ["La pimienta negra con la cúrcuma aumenta su absorción hasta un 2000%.", "Usa mango Ataulfo para la máxima dulzura natural.", "El agua de coco aporta electrolitos naturales."],
      variants: ["Añade papaya al mango para más enzimas digestivas.", "Sustituye agua de coco por zumo de naranja para más vitamina C."]
    },
    {
      id: "vegano_frutos_rojos",
      name: "Berry Blast Vegan Shake",
      calories: 195, protein: 9, fat: 5, carbs: 32,
      image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
      tag: "Antioxidante Vegano",
      ingredients: ["1 taza Arándanos congelados", "1/2 taza Frambuesas", "1 cucharada Semillas Lino molidas", "2 cucharadas Mantequilla Almendras", "250ml Leche de Almendras", "1 cucharadita Miel de Agave"],
      preparation: [
        "Usa frutos rojos congelados directamente sin descongelar para textura granizado.",
        "Vierte la leche de almendras en la batidora como base.",
        "Añade arándanos, frambuesas, lino molido y mantequilla de almendras.",
        "Agrega el agave al final.",
        "Bate 60 segundos a velocidad alta hasta textura suave y color violeta intenso."
      ],
      benefits: "Los antocianinas de los frutos rojos son de los antioxidantes más potentes de la naturaleza. El lino aporta omega-3 vegetal (ALA) y fibra soluble.",
      prepTime: "5 min",
      tips: ["Los frutos rojos congelados son igual de nutritivos que los frescos.", "El lino debe estar molido para que sus omega-3 se absorban.", "Añade proteína de guisante para un batido post-entreno vegano completo."],
      variants: ["Añade açaí en polvo para multiplicar los antioxidantes.", "Sustituye leche de almendras por leche de cáñamo para más proteína vegetal."]
    }
  ],
  bajasCalorias: [
    {
      id: "bajo_agua_coco_verde",
      name: "Coconut Green Zero",
      calories: 95, protein: 3, fat: 1, carbs: 16,
      image: "https://images.unsplash.com/photo-1557837903-b6f65e25ef73?auto=format&fit=crop&w=600&q=80",
      tag: "Ultra Ligero",
      ingredients: ["2 tazas Espinacas tiernas", "200ml Agua de Coco pura", "Zumo de 1 Limón", "1/2 Pepino", "Menta fresca", "Hielo abundante"],
      preparation: [
        "Lava las espinacas y pica el pepino en rodajas.",
        "Vierte el agua de coco como base en la batidora.",
        "Añade espinacas, pepino, zumo de limón y menta.",
        "Añade hielo abundante.",
        "Bate 60 segundos. Menos de 100 calorías totales."
      ],
      benefits: "Prácticamente sin calorías con gran poder saciante. Las espinacas aportan hierro, magnesio y vitaminas del grupo B sin apenas energía calórica.",
      prepTime: "3 min",
      tips: ["El hielo abundante hace el batido más voluminoso.", "El pepino es 96% agua y aporta frescor.", "Añade romero fresco para un aroma único."],
      variants: ["Añade 1/2 manzana verde para más dulzor y fibra.", "Sustituye menta por albahaca fresca."]
    },
    {
      id: "bajo_tomate_apio",
      name: "Gazpacho Smoothie",
      calories: 85, protein: 3, fat: 1, carbs: 14,
      image: "https://images.unsplash.com/photo-1622597463832-0b2d1a55fbe8?auto=format&fit=crop&w=600&q=80",
      tag: "Vegetal Ligero",
      ingredients: ["3 Tomates maduros", "2 ramas Apio", "1/2 Pimiento rojo", "1 diente Ajo pequeño", "Zumo de 1 Limón", "200ml Agua fría"],
      preparation: [
        "Lava y trocea todos los vegetales.",
        "Introduce el agua fría y el zumo de limón en la batidora.",
        "Añade tomates, apio, pimiento y ajo.",
        "Bate 60 segundos a velocidad alta.",
        "Cuela para un gazpacho smoothie o bebe con toda la fibra."
      ],
      benefits: "El licopeno del tomate es un potente antioxidante. El apio tiene propiedades diuréticas y el batido completo no llega a las 100 calorías.",
      prepTime: "5 min",
      tips: ["Usa tomates plenamente maduros para el mejor sabor.", "El ajo crudo tiene propiedades antimicrobianas naturales.", "Refrigera 30 minutos para más sabor."],
      variants: ["Añade pepino para más hidratación.", "Sustituye el ajo por jengibre para un sabor diferente."]
    },
    {
      id: "bajo_frambuesa_yogur",
      name: "Raspberry Yogurt Slim",
      calories: 120, protein: 12, fat: 1, carbs: 16,
      image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
      tag: "Proteico Bajo Cal",
      ingredients: ["1 taza Frambuesas congeladas", "200g Yogur Griego 0%", "100ml Agua fría", "Estevia o Eritritol", "1/2 cucharadita Vainilla"],
      preparation: [
        "Usa frambuesas directamente congeladas para textura cremosa.",
        "Combina yogur griego 0% y agua en la batidora.",
        "Añade frambuesas congeladas y vainilla.",
        "Agrega endulzante al gusto.",
        "Bate 40 segundos. Textura tipo sorbete cremoso."
      ],
      benefits: "Alta proteína con mínimas calorías. El yogur griego 0% aporta caseína de absorción lenta para saciedad prolongada. Las frambuesas tienen más fibra que la mayoría de frutas.",
      prepTime: "3 min",
      tips: ["El eritritol no tiene calorías y no eleva el azúcar en sangre.", "El yogur griego 0% tiene el doble de proteína que el normal.", "Añade hielo extra para más volumen sin calorías."],
      variants: ["Sustituye frambuesas por fresas para más vitamina C.", "Añade 1/2 scoop de proteína para un batido post-entreno bajo en calorías."]
    },
    {
      id: "bajo_melon_menta",
      name: "Honeydew Mint Cooler",
      calories: 90, protein: 2, fat: 0, carbs: 20,
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
      tag: "Refrescante Cero Grasa",
      ingredients: ["3 tazas Melón verde (Honeydew)", "1 puñado Menta fresca", "Zumo de 1 Lima", "200ml Agua fría", "Hielo", "Pizca de sal"],
      preparation: [
        "Retira las semillas del melón y córtalo en cubos.",
        "Congela los cubos de melón 1 hora para más textura.",
        "Combina agua fría, melón y menta en la batidora.",
        "Añade lima, pizca de sal e hielo.",
        "Bate 45 segundos. El color verde pálido es precioso."
      ],
      benefits: "El melón verde es 90% agua con apenas 34 calorías por 100g. Rico en vitamina C y potasio. La menta es digestiva y refrescante.",
      prepTime: "5 min",
      tips: ["El melón congelado da textura tipo granizado sin calorías extra.", "La pizca de sal marina resalta el sabor dulce del melón.", "Añade pepino para más hidratación."],
      variants: ["Sustituye melón verde por sandía para más licopeno.", "Añade jengibre rallado para un toque picante."]
    }
  ],
  fibra: [
    {
      id: "fibra_ciruela_avena",
      name: "Prune Oat Digestive Shake",
      calories: 275, protein: 10, fat: 4, carbs: 48,
      image: "https://images.unsplash.com/photo-1572635148818-ef6fd45eb394?auto=format&fit=crop&w=600&q=80",
      tag: "Alto en Fibra",
      ingredients: ["4 Ciruelas pasas sin hueso", "40g Avena integral", "250ml Leche de Avena", "150g Yogur Griego", "1 cucharada Psyllium", "1/2 cucharadita Canela"],
      preparation: [
        "Remoja las ciruelas pasas en agua caliente 10 minutos para ablandarlas.",
        "Hidrata la avena en 100ml de leche 5 minutos.",
        "Combina leche restante, yogur, avena hidratada y ciruelas en la batidora.",
        "Añade psyllium y canela.",
        "Bate 50 segundos. El psyllium se espesa rápido; toma inmediatamente."
      ],
      benefits: "Batido con más de 12g de fibra por porción. Las ciruelas pasas y el psyllium son los laxantes naturales más efectivos estudiados para la regularidad intestinal.",
      prepTime: "15 min",
      tips: ["El psyllium se debe tomar con mucha agua para evitar estreñimiento.", "Las ciruelas pasas son más efectivas que el jugo de ciruela.", "La avena tiene beta-glucanos que reducen el colesterol."],
      variants: ["Sustituye ciruelas por higos secos para más hierro.", "Añade linaza molida para más fibra y omega-3."]
    },
    {
      id: "fibra_manzana_linaza",
      name: "Apple Flaxseed Fiber Boost",
      calories: 220, protein: 7, fat: 8, carbs: 32,
      image: "https://images.unsplash.com/photo-1471943038711-9dff6a6e7ece?auto=format&fit=crop&w=600&q=80",
      tag: "Fibra Soluble",
      ingredients: ["2 Manzanas con piel", "2 cucharadas Linaza molida", "1 cucharada Semillas Chía", "250ml Agua de Coco", "1/2 cucharadita Canela", "Zumo de 1 Limón"],
      preparation: [
        "Lava bien las manzanas; deja la piel para aprovechar la pectina.",
        "Corta las manzanas en trozos retirando el corazón.",
        "Combina agua de coco, manzana y limón en la batidora.",
        "Añade linaza molida, chía y canela.",
        "Bate 60 segundos. La chía se espesará rápidamente."
      ],
      benefits: "La pectina de la manzana y los mucílagos de la linaza y chía forman un gel que atrapa grasas y azúcares, ralentizando la digestión y mejorando el tránsito.",
      prepTime: "5 min",
      tips: ["La linaza molida se absorbe mejor que la entera.", "No peles las manzanas; la mayor concentración de fibra está en la piel.", "Bebe inmediatamente; la chía espesa el batido rápidamente."],
      variants: ["Añade 1 pera para más dulzor y más pectina.", "Sustituye linaza por semillas de cáñamo para más proteína vegetal."]
    },
    {
      id: "fibra_batata_jengibre",
      name: "Sweet Potato Ginger Fiber",
      calories: 290, protein: 8, fat: 3, carbs: 55,
      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80",
      tag: "Prebiótico Natural",
      ingredients: ["1/2 Batata cocida y fría", "1cm Jengibre fresco", "1/2 cucharadita Cúrcuma", "250ml Leche de Coco", "1 cucharada Mantequilla Almendras", "1 cucharadita Miel"],
      preparation: [
        "Cuece la batata al vapor la noche anterior y refrigera.",
        "Pela la batata fría y córtala en trozos.",
        "Combina leche de coco, batata y jengibre rallado en la batidora.",
        "Añade cúrcuma, mantequilla de almendras y miel.",
        "Bate 60 segundos. La batata da una textura increíblemente cremosa."
      ],
      benefits: "La batata aporta almidón resistente que actúa como prebiótico, alimentando la microbiota intestinal. Rica en betacarotenos, vitamina A y fibra soluble.",
      prepTime: "8 min (+ cocción batata)",
      tips: ["La batata fría tiene más almidón resistente que la caliente.", "El almidón resistente de la batata es el mejor prebiótico natural.", "Añade canela para mejorar la sensibilidad a la insulina."],
      variants: ["Sustituye leche de coco por leche de avena para menos grasa.", "Añade proteína de vainilla para un batido post-entreno rico en fibra."]
    },
    {
      id: "fibra_pera_espinaca",
      name: "Pear Spinach Fiber Green",
      calories: 185, protein: 5, fat: 2, carbs: 36,
      image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80",
      tag: "Fibra Verde",
      ingredients: ["2 Peras maduras con piel", "2 tazas Espinacas", "1 cucharada Semillas Chía", "1 cucharada Salvado de Avena", "250ml Agua fría", "Zumo de 1 Limón"],
      preparation: [
        "Lava las peras con piel y trocéalas retirando el corazón.",
        "Introduce el agua y las espinacas en la batidora.",
        "Bate las espinacas 60 segundos para romper bien la fibra.",
        "Añade peras, chía, salvado de avena y limón.",
        "Bate 30 segundos más. Textura densa y nutritiva."
      ],
      benefits: "Más de 10g de fibra por porción. La pera y las espinacas son dos de las fuentes más completas de fibra soluble e insoluble, perfectas para la salud digestiva.",
      prepTime: "5 min",
      tips: ["No peles la pera; tiene el doble de fibra que pelada.", "El salvado de avena se disuelve perfectamente en batidos.", "El limón preserva las vitaminas y da frescor."],
      variants: ["Añade 1 plátano para más dulzor y potasio.", "Sustituye pera por manzana para más pectina."]
    }
  ]
};

const EJERCICIOS = {
  pecho: [
    {
      id: "pecho_flexiones",
      name: "Flexiones de Pecho",
      desc: "Excelente ejercicio con peso corporal para fortalecer el pectoral y empuje completo.",
      muscles: "Pectoral Mayor, Tríceps, Deltoides Anterior",
      reps: "4 series de 12-15 repeticiones",
      difficulty: "Principiante",
      tips: "Mantén el cuerpo alineado y los codos a 45 grados respecto al cuerpo para proteger la articulación del hombro.",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80",
      rest: 60,
      steps: ["Colócate en posición de plancha alta con manos ligeramente más anchas que los hombros.", "Mantén el cuerpo en línea recta de la cabeza a los talones.", "Baja el pecho controladamente hasta rozar el suelo.", "Empuja hacia arriba extendiendo completamente los brazos.", "Repite sin dejar caer las caderas ni el abdomen."],
      commonErrors: ["Dejar caer las caderas hacia abajo.", "Codos abiertos a 90 grados (riesgo de hombro).", "Bajar solo a la mitad del rango de movimiento."],
      safetyTips: ["Activa el core antes de bajar.", "Si tienes dolor de muñeca, usa puños cerrados o apoyos especiales."],
      benefits: ["Fortalece el tren superior completo.", "Mejora la estabilidad del core.", "No requiere equipamiento."]
    },
    {
      id: "pecho_press_banca",
      name: "Press de Banca con Barra",
      desc: "El movimiento rey para el desarrollo de la fuerza y volumen del pectoral completo.",
      muscles: "Pectoral Mayor, Deltoides Anterior, Tríceps Braquial",
      reps: "4 series de 8-10 repeticiones",
      difficulty: "Intermedio",
      tips: "Retrae fuertemente las escápulas hacia el banco antes de sacar la barra y empuja aplicando fuerza desde los talones.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      rest: 90
    },
    {
      id: "pecho_aperturas",
      name: "Aperturas con Mancuernas",
      desc: "Aislamiento pectoral óptimo para estirar y congestionar las fibras en banco plano.",
      muscles: "Pectoral Mayor, Deltoides Anterior",
      reps: "3 series de 12-15 repeticiones",
      difficulty: "Intermedio",
      tips: "Mantén una ligera flexión constante en los codos. Abre de forma controlada sintiendo el estiramiento completo en la caja torácica.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "pecho_inclinado",
      name: "Press Inclinado con Mancuernas",
      desc: "Variación enfocada en desarrollar la porción clavicular superior del pectoral.",
      muscles: "Pectoral Superior, Deltoides Anterior, Tríceps",
      reps: "4 series de 10 repeticiones",
      difficulty: "Intermedio",
      tips: "Ajusta el banco a unos 30-45 grados. Controla el descenso de las mancuernas hasta la altura del pecho antes de empujar.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80",
      rest: 90
    },
    {
      id: "pecho_declinadas",
      name: "Flexiones Declinadas",
      desc: "Lagartijas con pies elevados sobre un banco para desplazar la carga al haz superior del pectoral.",
      muscles: "Pectoral Clavicular, Deltoides Anterior, Tríceps",
      reps: "3 series de 12 repeticiones",
      difficulty: "Intermedio",
      tips: "Coloca tus pies firmemente en un banco y mantén tus manos en el suelo. Baja el pecho de forma recta y controlada.",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "pecho_polea",
      name: "Cruces en Polea",
      desc: "Tensión mecánica constante a lo largo de todo el movimiento para un bombeo pectoral brutal.",
      muscles: "Pectoral Mayor (Fibras Medias e Inferiores)",
      reps: "3 series de 15 repeticiones",
      difficulty: "Avanzado",
      tips: "Da un paso adelante para ganar tensión previa. Junta las manos al frente imitando un abrazo apretado e inclina ligeramente el torso.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80",
      rest: 60
    }
  ],
  espalda: [
    {
      id: "espalda_dominadas",
      name: "Dominadas Pronas",
      desc: "El ejercicio de tracción estrella para desarrollar amplitud en el dorsal ancho.",
      muscles: "Dorsal Ancho, Bíceps Braquial, Redondo Mayor",
      reps: "4 series de 6-10 repeticiones",
      difficulty: "Avanzado",
      tips: "Tira activamente de tus codos hacia el suelo y saca el pecho al llegar a la parte superior de la barra.",
      image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80",
      rest: 120
    },
    {
      id: "espalda_remo_mancuerna",
      name: "Remo unilateral con Mancuerna",
      desc: "Constructor de espalda unilateral que mejora la asimetría y el control del núcleo.",
      muscles: "Dorsal Ancho, Trapecio Medio, Romboides",
      reps: "3 series de 10-12 repeticiones por lado",
      difficulty: "Intermedio",
      tips: "Apoya rodilla y mano del mismo lado en el banco. Tira de la mancuerna en un arco hacia la cadera rozando el costado.",
      image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "espalda_peso_muerto",
      name: "Peso Muerto con Barra",
      desc: "El ejercicio definitivo de cadena posterior para construir fuerza integral y lumbares de acero.",
      muscles: "Erectores Espinales, Glúteos, Isquiotibiales, Espalda Completa",
      reps: "4 series de 6 repeticiones",
      difficulty: "Avanzado",
      tips: "Mantén la barra siempre pegada a tus piernas. Mantén la columna en posición neutra y empuja con tus talones contra el suelo.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80",
      rest: 120
    },
    {
      id: "espalda_remo_barra",
      name: "Remo con Barra a 45 grados",
      desc: "Desarrolla densidad masiva en la zona media y superior de la espalda.",
      muscles: "Dorsal Ancho, Romboides, Redondo Mayor, Trapecio",
      reps: "4 series de 8-10 repeticiones",
      difficulty: "Intermedio",
      tips: "Inclina tu torso rígido a unos 45 grados con las rodillas ligeramente desbloqueadas. Lleva la barra rozando los muslos hacia tu ombligo.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      rest: 90
    },
    {
      id: "espalda_jalon",
      name: "Jalón al Pecho",
      desc: "Movimiento de tracción vertical excelente para construir amplitud en máquina de poleas.",
      muscles: "Dorsal Ancho, Bíceps, Redondo Mayor",
      reps: "4 series de 10-12 repeticiones",
      difficulty: "Principiante",
      tips: "Sujeta la barra con agarre amplio. Inclínate levemente hacia atrás y tira de la barra hacia tu clavícula apretando la espalda.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      rest: 75
    },
    {
      id: "espalda_lumbares",
      name: "Hiperextensiones Lumbares",
      desc: "Refuerzo isométrico y dinámico focalizado en fortalecer el erector espinal y proteger las lumbares.",
      muscles: "Erectores Espinales, Glúteos, Isquiotibiales",
      reps: "3 series de 15 repeticiones",
      difficulty: "Principiante",
      tips: "Baja de forma lenta el tronco sin flexionar rodillas y asciende hasta alinear la columna, evitando hiperextender el cuello al final.",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80",
      rest: 60
    }
  ],
  biceps: [
    {
      id: "biceps_curl",
      name: "Curl de Bíceps con Mancuernas",
      desc: "El clásico constructor del bíceps para lograr fuerza de flexión y definición en brazos.",
      muscles: "Bíceps Braquial, Braquial Anterior",
      reps: "3 series de 12 repeticiones",
      difficulty: "Principiante",
      tips: "Mantén tus codos firmes a tus costados y gira la palma hacia arriba en la segunda mitad del ascenso.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "biceps_martillo",
      name: "Curl Martillo con Mancuernas",
      desc: "Excelente para el desarrollo de la porción larga y el músculo braquiorradial.",
      muscles: "Bíceps (Porción Larga), Braquiorradial",
      reps: "3 series de 12 repeticiones",
      difficulty: "Principiante",
      tips: "Mantén el agarre neutro durante todo el rango. Sube con potencia sin balancear tu torso ni utilizar inercia lumbar.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "biceps_concentrado",
      name: "Curl Concentrado sentado",
      desc: "Aislamiento absoluto enfocado en potenciar el pico de contracción del bíceps.",
      muscles: "Bíceps Braquial",
      reps: "3 series de 12-15 repeticiones",
      difficulty: "Intermedio",
      tips: "Apoya el codo firmemente en la cara interna del muslo y realiza el curl estricto sin inclinar los hombros hacia atrás.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      rest: 45
    },
    {
      id: "biceps_barraz",
      name: "Curl con Barra Z",
      desc: "El mejor constructor de volumen en bíceps con un agarre en ángulo semi-pronado que protege las muñecas.",
      muscles: "Bíceps Braquial, Braquiorradial",
      reps: "4 series de 8-10 repeticiones",
      difficulty: "Intermedio",
      tips: "Sujeta la barra en las curvas de agarre. Mantén los codos quietos y flexiona los brazos con fuerza controlando la bajada.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80",
      rest: 90
    },
    {
      id: "biceps_spider",
      name: "Curl Araña (Spider Curl)",
      desc: "Flexión de bíceps tumbado boca abajo en banco inclinado, anulando cualquier tipo de ayuda corporal.",
      muscles: "Bíceps Braquial (Porción Corta)",
      reps: "3 series de 12 repeticiones",
      difficulty: "Avanzado",
      tips: "Apoya tu pecho en el banco a 45 grados. Deja colgar tus brazos verticalmente y realiza el curl apretando intensamente arriba.",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80",
      rest: 60
    }
  ],
  triceps: [
    {
      id: "triceps_fondos",
      name: "Fondos entre Bancos",
      desc: "Excelente ejercicio con el propio peso corporal para esculpir la cara trasera de los brazos.",
      muscles: "Tríceps Braquial, Deltoides Anterior",
      reps: "3 series de 12-15 repeticiones",
      difficulty: "Principiante",
      tips: "Mantén tu tronco recto y desciende lo más pegado al banco que te sea posible, sin separar el trasero del borde.",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "triceps_copa",
      name: "Extensión Copa tras Cabeza",
      desc: "Excelente para estirar y sobrecargar la porción larga del tríceps con mancuerna.",
      muscles: "Tríceps (Porción Larga)",
      reps: "3 series de 12 repeticiones",
      difficulty: "Principiante",
      tips: "Mantén tus codos lo más cerrados posible apuntando al frente mientras extiendes el peso en trayectoria vertical.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "triceps_patada",
      name: "Patada de Tríceps",
      desc: "Movimiento de aislamiento que bloquea y da forma de herradura al tríceps.",
      muscles: "Tríceps Braquial",
      reps: "3 series de 15 repeticiones",
      difficulty: "Principiante",
      tips: "Eleva el codo y déjalo anclado paralelo al suelo. Extiende únicamente el antebrazo hacia atrás apretando al final.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      rest: 45
    },
    {
      id: "triceps_polea",
      name: "Extensión en Polea Alta",
      desc: "Tensión continua fantástica para definir el tríceps con empuje en cable.",
      muscles: "Tríceps (Codos bloqueados)",
      reps: "4 series de 12 repeticiones",
      difficulty: "Principiante",
      tips: "Sujeta la cuerda o barra, mantén los codos pegados a tu caja torácica y empuja firmemente hacia abajo abriendo los extremos de la cuerda.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "triceps_frances",
      name: "Press Francés con Barra",
      desc: "El gran constructor del tríceps sobre banco plano para ganar fuerza de bloqueo.",
      muscles: "Tríceps Braquial (Principalmente Porción Media y Larga)",
      reps: "4 series de 10 repeticiones",
      difficulty: "Intermedio",
      tips: "Tumbado sobre el banco, baja la barra de forma muy controlada en arco hacia tu frente, manteniendo los codos apuntando al techo.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      rest: 75
    }
  ],
  hombros: [
    {
      id: "hombros_press",
      name: "Press Militar con Mancuernas",
      desc: "Excelente ejercicio compuesto vertical para unos hombros fuertes y rocosos.",
      muscles: "Deltoides (Anterior y Lateral), Tríceps",
      reps: "4 series de 10 repeticiones",
      difficulty: "Intermedio",
      tips: "Empuja las mancuernas en vertical de forma estricta. Aprieta el core y evita arquear excesivamente la zona lumbar.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80",
      rest: 90
    },
    {
      id: "hombros_laterales",
      name: "Elevaciones Laterales",
      desc: "Aislamiento perfecto enfocado en la cabeza lateral para dar silueta en V.",
      muscles: "Deltoides Lateral",
      reps: "3 series de 15 repeticiones",
      difficulty: "Principiante",
      tips: "Sube las mancuernas de lado hasta la altura de tus hombros. Dirige el movimiento levantando ligeramente los codos.",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "hombros_pajaros",
      name: "Pájaros con Mancuerna",
      desc: "Enfocado en deltoides posterior, vital para la salud postural de tus hombros.",
      muscles: "Deltoides Posterior, Trapecio",
      reps: "3 series de 12 repeticiones",
      difficulty: "Principiante",
      tips: "Inclínate desde la cadera con la espalda recta. Eleva los codos hacia afuera retrayendo la parte trasera de tus hombros.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "hombros_arnold",
      name: "Press Arnold",
      desc: "Desarrollado por Arnold Schwarzenegger, rota el hombro bajo tensión estimulando las 3 cabezas.",
      muscles: "Deltoides Anterior, Lateral y Posterior",
      reps: "3 series de 10-12 repeticiones",
      difficulty: "Intermedio",
      tips: "Comienza con las palmas mirando hacia tu pecho a la altura de tu barbilla. Rota las muñecas hacia afuera a medida que empujas arriba.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80",
      rest: 90
    },
    {
      id: "hombros_frontales",
      name: "Elevaciones Frontales con Disco",
      desc: "Enfoque localizado y aislamiento absoluto en el haz anterior del deltoides.",
      muscles: "Deltoides Anterior, Pectoral Superior",
      reps: "3 series de 12 repeticiones",
      difficulty: "Principiante",
      tips: "Sujeta un disco olímpico por los lados y elévalo de forma estricta hasta alinear tus brazos rectos con tus ojos.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80",
      rest: 60
    }
  ],
  piernas: [
    {
      id: "piernas_sentadillas",
      name: "Sentadillas Libres",
      desc: "El gran constructor del tren inferior que desarrolla cuádriceps, glúteos y resistencia.",
      muscles: "Cuádriceps, Glúteo Mayor, Isquiotibiales, Abdomen",
      reps: "4 series de 12 repeticiones",
      difficulty: "Principiante",
      tips: "Inicia el descenso empujando la cadera atrás como si fueras a sentarte. Mantén las rodillas estables alineadas con la punta del pie.",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
      rest: 90
    },
    {
      id: "piernas_zancadas",
      name: "Zancadas Dinámicas",
      desc: "Desarrolla fuerza unilateral, estabilidad de cadera y potencia atlética en cada zancada.",
      muscles: "Cuádriceps, Glúteos, Isquiotibiales",
      reps: "3 series de 12 repeticiones por pierna",
      difficulty: "Principiante",
      tips: "Da un paso amplio adelante. La rodilla de atrás debe bajar verticalmente casi rozando el suelo en ángulo de 90 grados.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "piernas_hipthrust",
      name: "Hip Thrust con Mancuerna",
      desc: "El ejercicio estrella para hipertrofia y desarrollo directo de los glúteos.",
      muscles: "Glúteo Mayor, Glúteo Medio, Isquiotibiales",
      reps: "4 series de 12-15 repeticiones",
      difficulty: "Intermedio",
      tips: "Apoya escápulas en un banco o sofá. Empuja desde los talones, sube caderas y aprieta glúteos un segundo en el bloqueo superior.",
      image: "https://images.unsplash.com/photo-1590556409324-aa1d726e5c3c?auto=format&fit=crop&w=600&q=80",
      rest: 90
    },
    {
      id: "piernas_bulgaras",
      name: "Sentadilla Búlgara",
      desc: "Excelente y retador constructor de fuerza unilateral en cuádriceps y estabilidad pélvica.",
      muscles: "Cuádriceps, Glúteo Mayor, Core",
      reps: "3 series de 8-10 repeticiones por pierna",
      difficulty: "Avanzado",
      tips: "Apoya el empeine trasero en un banco plano estable. Mantén el tronco rígido y desciende hasta que el muslo delantero quede paralelo al suelo.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
      rest: 90
    },
    {
      id: "piernas_rumano",
      name: "Peso Muerto Rumano",
      desc: "Excelente estiramiento y contracción directa para desarrollar isquiotibiales y glúteos definidos.",
      muscles: "Isquiotibiales, Glúteos, Lumbares",
      reps: "4 series de 10 repeticiones",
      difficulty: "Intermedio",
      tips: "Desbloquea las rodillas. Empuja tu cadera hacia atrás como queriendo tocar la pared detrás de ti, bajando el peso rozando tus espinillas.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80",
      rest: 75
    },
    {
      id: "piernas_gemelos",
      name: "Elevación de Gemelos de pie",
      desc: "Aislamiento directo para tonificar e hipertrofiar los gemelos de forma estricta.",
      muscles: "Gastrocnemio, Sóleo",
      reps: "4 series de 20 repeticiones",
      difficulty: "Principiante",
      tips: "Elévate sobre la punta de tus pies de forma explosiva y haz una pausa de un segundo en el punto de contracción máxima.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      rest: 45
    }
  ],
  abdominales: [
    {
      id: "abs_crunch",
      name: "Crunch Abdominal Clásico",
      desc: "El movimiento tradicional de flexión de columna para aislar el abdomen alto de forma localizada.",
      muscles: "Recto Abdominal Superior",
      reps: "3 series de 15-20 repeticiones",
      difficulty: "Principiante",
      tips: "No tires del cuello. Concéntrate únicamente en exhalar al comprimir tu abdomen y acercar tus costillas a tu cadera.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
      rest: 45
    },
    {
      id: "abs_plancha",
      name: "Plancha Isométrica",
      desc: "Estabilización estricta del núcleo para corregir postura y proteger la zona lumbar.",
      muscles: "Core Completo, Transverso Abdominal, Glúteos",
      reps: "3 series de 45-60 segundos",
      difficulty: "Principiante",
      tips: "Mantén el cuerpo plano. Empuja tus codos contra el suelo y aprieta activamente glúteos e intestinos simulando tensión previa a recibir un golpe.",
      image: "https://images.unsplash.com/photo-1566241477600-ac026ad43874?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "abs_elevaciones",
      name: "Elevaciones de Piernas",
      desc: "Excelente y demandante ejercicio para tonificar la zona inferior de la pared abdominal.",
      muscles: "Recto Abdominal Inferior, Psoas Ilíaco",
      reps: "3 series de 12-15 repeticiones",
      difficulty: "Principiante",
      tips: "Boca arriba con manos bajo tus glúteos para anular el arco lumbar. Sube estirado y desciende muy despacio sin tocar la colchoneta.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "abs_giros",
      name: "Giros Rusos",
      desc: "Estupendo movimiento rotacional que esculpe los oblicuos de la cintura activa.",
      muscles: "Oblicuos, Transverso Abdominal",
      reps: "3 series de 20 repeticiones",
      difficulty: "Principiante",
      tips: "Eleva levemente los talones de la colchoneta e inclina tu espalda recta. Rota el tronco tocando con tus manos alternamente a cada lado.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      rest: 45
    },
    {
      id: "abs_planchalateral",
      name: "Plancha Lateral",
      desc: "Focalizado en la estabilidad oblicua y el fortalecimiento de la musculatura lateral del core.",
      muscles: "Oblicuos, Cuadrado Lumbar, Estabilizadores de Cadera",
      reps: "3 series de 30s por lado",
      difficulty: "Intermedio",
      tips: "Apoya el antebrazo bajo tu hombro y eleva la cadera en línea recta con el cuerpo, manteniendo los hombros encajados atrás.",
      image: "https://images.unsplash.com/photo-1566241477600-ac026ad43874?auto=format&fit=crop&w=600&q=80",
      rest: 60
    },
    {
      id: "abs_escaladores",
      name: "Escaladores (Mountain Climbers)",
      desc: "Fusión de ejercicio cardiovascular y de core que dispara la termogénesis metabólica.",
      muscles: "Recto Abdominal, Hombros, Flexores de Cadera, Cardio",
      reps: "3 series de 40 segundos",
      difficulty: "Principiante",
      tips: "En posición de flexión de brazos con la cadera baja, lleva las rodillas alternamente hacia el pecho simulando una carrera rápida de subida.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      rest: 45,
      steps: ["Posición de plancha alta: manos bajo los hombros.", "Cuerpo en línea recta, cadera sin elevarse.", "Lleva rápidamente la rodilla derecha al pecho.", "Regresa y lleva la rodilla izquierda al pecho.", "Alterna con rapidez manteniendo la cadera estable."],
      commonErrors: ["Elevar las caderas al mover las piernas.", "Movimiento demasiado lento.", "No mantener la posición de plancha activa."],
      safetyTips: ["Si la forma se deteriora, detente y descansa.", "Comienza despacio y aumenta la velocidad.", "Mantén la respiración constante."],
      benefits: ["Combina core y cardio simultáneamente.", "Quema calorías mientras fortalece el abdomen.", "Ideal para HIIT y circuits de alta intensidad."]
    }
  ],
  gluteos: [
    {
      id: "gluteos_sentadilla_sumo",
      name: "Sentadilla Sumo",
      desc: "Variante de sentadilla con apertura de piernas que activa directamente el glúteo mayor y los aductores.",
      muscles: "Glúteo Mayor, Glúteo Medio, Aductores, Cuádriceps",
      reps: "4 series de 12 repeticiones",
      difficulty: "Principiante",
      tips: "Pies más anchos que los hombros y puntas hacia afuera a 45°. Mantén el torso recto y empuja las rodillas hacia afuera al bajar.",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
      rest: 75,
      steps: ["Pies significativamente más anchos que los hombros.", "Puntas de los pies giradas 45° hacia afuera.", "Baja las caderas empujando las rodillas hacia afuera.", "Muslos paralelos al suelo.", "Sube apretando glúteos y empujando desde los talones."],
      commonErrors: ["Rodillas que caen hacia adentro.", "Puntas de pie demasiado abiertas.", "Torso muy inclinado hacia adelante."],
      safetyTips: ["Usa un contrapeso frente al pecho para equilibrio.", "Flexibilidad de aductores puede limitar el rango.", "Progresión: añade mancuerna o kettlebell entre las piernas."],
      benefits: ["Mayor activación de glúteos que la sentadilla convencional.", "Activa los aductores internos.", "Mejora la movilidad de cadera."]
    },
    {
      id: "gluteos_patada_trasera",
      name: "Patada de Glúteo Trasera",
      desc: "Extensión de cadera en cuadrupedia que aísla el glúteo mayor sin sobrecargar la espalda.",
      muscles: "Glúteo Mayor, Isquiotibiales",
      reps: "3 series de 15 repeticiones por lado",
      difficulty: "Principiante",
      tips: "En cuadrupedia, mantén la rodilla doblada a 90° y lleva el talón hacia el techo apretando fuertemente el glúteo en la cima.",
      image: "https://images.unsplash.com/photo-1590556409324-aa1d726e5c3c?auto=format&fit=crop&w=600&q=80",
      rest: 45,
      steps: ["En cuadrupedia, rodillas bajo caderas y manos bajo hombros.", "Mantén la rodilla derecha a 90°.", "Lleva el talón derecho hacia el techo extendiendo la cadera.", "Pausa 1-2 segundos apretando el glúteo.", "Baja controladamente y repite."],
      commonErrors: ["Rotar la cadera al elevar la pierna.", "Extender la espalda baja en lugar del glúteo.", "Pierna demasiado recta."],
      safetyTips: ["Mantén el abdomen activado para proteger la espalda.", "El movimiento es en la articulación de la cadera únicamente.", "Añade bandas elásticas para más progresión."],
      benefits: ["Aislamiento completo del glúteo mayor.", "Ideal para principiantes que no sienten el glúteo.", "Excelente activación antes de ejercicios pesados."]
    },
    {
      id: "gluteos_bridge",
      name: "Glute Bridge en el Suelo",
      desc: "La variante accesible del hip thrust para activar y fortalecer el glúteo mayor.",
      muscles: "Glúteo Mayor, Isquiotibiales",
      reps: "4 series de 20 repeticiones",
      difficulty: "Principiante",
      tips: "Tumbado boca arriba con rodillas a 90°. Empuja desde los talones elevando la cadera y aprieta el glúteo 2 segundos en la cima.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
      rest: 45,
      steps: ["Tumbado boca arriba, rodillas dobladas a 90°.", "Pies planos en el suelo a la anchura de cadera.", "Aprieta el abdomen y eleva las caderas.", "Forma una línea recta de hombros a rodillas.", "Pausa 2 segundos apretando el glúteo y baja."],
      commonErrors: ["Elevar las caderas arqueando la zona lumbar.", "No apretar el glúteo en la cima.", "Talones que se despegan del suelo."],
      safetyTips: ["Ideal como activación de glúteo antes de sentadillas.", "Progresión: añade mancuerna o banda de resistencia.", "Versión a una pierna para más dificultad."],
      benefits: ["Activa el glúteo sin equipamiento.", "Corrige la inhibición del glúteo por sedentarismo.", "Base para el hip thrust con barra."]
    },
    {
      id: "gluteos_peso_muerto_mono",
      name: "Peso Muerto a Una Pierna",
      desc: "El peso muerto unilateral que trabaja el glúteo, el equilibrio y la estabilidad del core.",
      muscles: "Glúteo Mayor, Isquiotibiales, Core",
      reps: "3 series de 8-10 repeticiones por lado",
      difficulty: "Avanzado",
      tips: "Mantén la espalda plana y la mirada al suelo. La pierna trasera sube en línea con el torso mientras el torso baja paralelo al suelo.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80",
      rest: 75,
      steps: ["Parado sobre una pierna con una mancuerna en la mano opuesta.", "Mantén la espalda recta, inclina el torso hacia adelante.", "La pierna libre sube hacia atrás en línea con el torso.", "Baja hasta que el torso esté casi paralelo al suelo.", "Regresa apretando el glúteo."],
      commonErrors: ["La espalda baja que se redondea.", "La cadera que se abre de lado.", "Usar cargas excesivas comprometiendo el equilibrio."],
      safetyTips: ["Empieza sin peso para dominar el equilibrio.", "Mira un punto fijo en el suelo para estabilidad.", "Si hay mareos, acércate a una pared para soporte."],
      benefits: ["Corrección de desequilibrios entre glúteos.", "Máximo estímulo neuromuscular.", "Mejora el equilibrio unilateral crucial en deportes."]
    },
    {
      id: "gluteos_sentadilla_copa",
      name: "Sentadilla Copa (Goblet Squat)",
      desc: "Sentadilla con mancuerna al pecho que mejora la técnica y activa el glúteo.",
      muscles: "Glúteo Mayor, Cuádriceps, Core",
      reps: "3 series de 12-15 repeticiones",
      difficulty: "Principiante",
      tips: "Sostén la mancuerna contra el pecho. El contrapeso te permite mantener el torso más erguido, activando más el glúteo.",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
      rest: 60,
      steps: ["Sostén una mancuerna verticalmente contra el pecho.", "Pies a la anchura de cadera o ligeramente más anchos.", "Baja profundamente manteniendo el torso erguido.", "Los codos tocan o van dentro de las rodillas en la cima.", "Sube empujando desde los talones apretando glúteos."],
      commonErrors: ["No bajar suficientemente profundo.", "Torso que cae hacia adelante.", "La mancuerna que se aleja del pecho."],
      safetyTips: ["Ideal para aprender la sentadilla correctamente.", "El peso frontal ayuda a contrarrestar la tendencia a inclinarse.", "Progresión perfecta antes de la sentadilla con barra."],
      benefits: ["Perfecciona la técnica de sentadilla.", "Activa glúteos en un rango profundo.", "Seguro y efectivo para todos los niveles."]
    }
  ],
  cardio: [
    {
      id: "cardio_jumping_jacks",
      name: "Jumping Jacks (Saltos de Tijera)",
      desc: "El ejercicio cardiovascular clásico para calentar y elevar la frecuencia cardíaca rápidamente.",
      muscles: "Cardio, Glúteo Medio, Hombros, Gemelos",
      reps: "3 series de 45 segundos",
      difficulty: "Principiante",
      tips: "Coordina brazos y piernas simultáneamente. Salta ligeramente para reducir el impacto o hazlo sin salto (low impact).",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
      rest: 30,
      steps: ["Parado con pies juntos y brazos a los costados.", "Salta abriendo los pies más anchos que los hombros.", "Sube los brazos hasta que se junten sobre la cabeza.", "Salta regresando pies juntos y brazos a los costados.", "Mantén un ritmo constante y la respiración estable."],
      commonErrors: ["Movimiento de brazos y piernas desincronizado.", "Impacto excesivo en el suelo.", "No mantener el ritmo."],
      safetyTips: ["Usa calzado con buena amortiguación.", "Versión sin salto para personas con problemas de rodilla.", "Comienza despacio e incrementa la velocidad."],
      benefits: ["Calentamiento total del cuerpo en segundos.", "Mejora la coordinación aeróbica.", "Quema calorías sin equipamiento."]
    },
    {
      id: "cardio_burpee",
      name: "Burpee Completo",
      desc: "El ejercicio de cuerpo completo más intenso para quemar calorías y desarrollar potencia.",
      muscles: "Cuerpo Completo, Cardio",
      reps: "3 series de 10-15 repeticiones",
      difficulty: "Avanzado",
      tips: "Mantén el ritmo pero prioriza la técnica. No saltes en la parte superior si estás comenzando.",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80",
      rest: 60,
      steps: ["Parado, baja en cuclillas y apoya las manos en el suelo.", "Salta los pies atrás hasta posición de flexión.", "Realiza una flexión completa (opcional).", "Salta los pies de vuelta hacia las manos.", "Salta y abre los brazos sobre la cabeza."],
      commonErrors: ["Cadera que sube demasiado en la posición de plancha.", "Aterrizar con rodillas bloqueadas al saltar.", "No mantener la posición de plancha antes de la flexión."],
      safetyTips: ["Modifica quitando el salto si hay problemas de rodilla.", "Respira constantemente durante el movimiento.", "No hagas burpees con fatiga extrema y técnica deteriorada."],
      benefits: ["Quema hasta 15 calorías por minuto.", "Ejercita todos los grupos musculares.", "Mejora la potencia aeróbica y anaeróbica."]
    },
    {
      id: "cardio_salto_cuerda",
      name: "Salto a la Cuerda",
      desc: "El cardio más efectivo y portátil para quemar grasa y mejorar la coordinación.",
      muscles: "Gemelos, Cardio, Coordinación, Pies",
      reps: "3 series de 60 segundos",
      difficulty: "Principiante",
      tips: "Salta con ambos pies juntos o alterna (carrera). Mantén los codos cerca del cuerpo rotando las muñecas, no los hombros.",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80",
      rest: 30,
      steps: ["Sostén los mangos con los codos cerca del cuerpo.", "Gira la cuerda con movimiento de muñecas.", "Salta justo lo suficiente para que la cuerda pase.", "Aterriza suavemente sobre la punta del pie.", "Mantén el ritmo constante."],
      commonErrors: ["Saltar demasiado alto.", "Rotar los hombros en lugar de las muñecas.", "Aterrizar con toda la planta del pie."],
      safetyTips: ["Empieza 15-20 segundos y ve aumentando.", "Superficie plana y sin obstáculos.", "Ajusta la longitud de la cuerda para tu altura."],
      benefits: ["Quema 10-16 calorías por minuto.", "Mejora la coordinación y el ritmo.", "Fortalece gemelos y tobillos."]
    },
    {
      id: "cardio_correr_lugar",
      name: "Carrera en el Sitio (High Knees)",
      desc: "Simulación de carrera levantando rodillas altas para máxima activación cardiovascular.",
      muscles: "Cuádriceps, Flexores de Cadera, Cardio",
      reps: "4 series de 30 segundos",
      difficulty: "Principiante",
      tips: "Levanta las rodillas por encima de la cadera en cada paso. Acompaña el movimiento con los brazos alternados como si corrieses.",
      image: "https://images.unsplash.com/photo-1566241477600-ac026ad43874?auto=format&fit=crop&w=600&q=80",
      rest: 30,
      steps: ["Parado con pies a la anchura de cadera.", "Levanta la rodilla derecha por encima de la cadera.", "Alterna rápidamente a la rodilla izquierda.", "Acompaña con brazos alternativos como en la carrera.", "Mantén el torso erguido durante todo el movimiento."],
      commonErrors: ["Rodillas que no llegan a la cadera.", "Torso que se inclina hacia adelante.", "Movimiento de brazos rígido."],
      safetyTips: ["Ideal para hacer cardio en espacios pequeños.", "Comienza despacio y aumenta la velocidad.", "Si hay dolor en rodillas, reduce la altura."],
      benefits: ["Excelente calentamiento y ejercicio cardiovascular.", "Activa los flexores de cadera.", "No requiere equipamiento ni espacio."]
    }
  ],
  hiit: [
    {
      id: "hiit_tabata_sentadillas",
      name: "Tabata de Sentadillas",
      desc: "Protocolo Tabata: 20s de trabajo intenso / 10s de descanso x 8 rondas.",
      muscles: "Cuádriceps, Glúteos, Cardio",
      reps: "8 rondas: 20s trabajo / 10s descanso",
      difficulty: "Avanzado",
      tips: "Durante los 20s, realiza el máximo de sentadillas posibles manteniendo la técnica correcta. El descanso de 10s es real descanso.",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
      rest: 120,
      steps: ["Configura el temporizador HIIT: 20s trabajo / 10s descanso.", "Durante los 20s: sentadillas con explosividad máxima.", "Durante los 10s: recuperación completa.", "Repite el ciclo 8 veces (4 minutos totales).", "Registra cuántas sentadillas haces en cada ronda."],
      commonErrors: ["Perder la técnica por la velocidad.", "No descansar completamente en los 10s.", "Reducir la profundidad de la sentadilla por fatiga."],
      safetyTips: ["El Tabata fue probado en atletas olímpicos.", "4 minutos es suficiente si la intensidad es máxima.", "No hagas más de 3 sesiones de Tabata por semana."],
      benefits: ["Mejora el VO2 máximo en solo 4 minutos.", "Efecto EPOC que quema calorías 24h después.", "Desarrolla resistencia aeróbica y anaeróbica."]
    },
    {
      id: "hiit_circuito_cuerpo",
      name: "Circuito HIIT de Cuerpo Completo",
      desc: "Circuito de 5 ejercicios seguidos sin descanso para quemar calorías de forma eficiente.",
      muscles: "Cuerpo Completo, Cardio",
      reps: "4 rondas: 45s cada ejercicio, 15s descanso entre rondas",
      difficulty: "Avanzado",
      tips: "Los 5 ejercicios: Burpees, Saltos en estrella, Mountain Climbers, Sentadillas salto y Flexiones. Sin descanso entre ejercicios.",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80",
      rest: 120,
      steps: ["Burpees 45s → Jumping Jacks 45s → Mountain Climbers 45s → Sentadillas Salto 45s → Flexiones 45s.", "Descanso 15s.", "Repite 3 veces más.", "Hidratación y elongación al finalizar.", "Total: aproximadamente 22-25 minutos de trabajo."],
      commonErrors: ["Elegir ejercicios que no conoces bien.", "No tener agua cerca.", "Empezar demasiado rápido y agotarse."],
      safetyTips: ["No hagas este circuito más de 3 veces por semana.", "Escucha a tu cuerpo: el agotamiento extremo es señal de parar.", "La hidratación previa es clave."],
      benefits: ["Quema hasta 600 calorías en 25 minutos.", "Activa todos los grupos musculares.", "Mejora la resistencia general del cuerpo."]
    },
    {
      id: "hiit_jump_squat",
      name: "Sentadilla con Salto (Jump Squat)",
      desc: "Explosión de potencia que combina sentadilla y salto para máxima activación muscular y cardio.",
      muscles: "Cuádriceps, Glúteos, Gemelos, Cardio",
      reps: "4 series de 12-15 repeticiones",
      difficulty: "Intermedio",
      tips: "Baja en sentadilla profunda y explota hacia arriba saltando. Aterriza suavemente sobre las puntas y absorbe el impacto con las rodillas.",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
      rest: 60,
      steps: ["Pies a la anchura de hombros.", "Baja en sentadilla profunda.", "Desde el punto más bajo, salta explosivamente.", "Extiende completamente el cuerpo en el aire.", "Aterriza con rodillas ligeramente dobladas y baja inmediatamente."],
      commonErrors: ["Rodillas que bloquean completamente al aterrizar.", "No bajar suficientemente en la fase de sentadilla.", "Salto sin extensión completa del cuerpo."],
      safetyTips: ["Superficie blanda si es posible.", "No hagas jump squats con dolor de rodilla.", "Reduce el volumen si sientes las articulaciones cargadas."],
      benefits: ["Desarrolla la potencia muscular explosiva.", "Activa más unidades motoras que la sentadilla normal.", "Excelente para deportes que requieren salto."]
    },
    {
      id: "hiit_escaleras",
      name: "Entrenamiento en Escaleras",
      desc: "Subir y bajar escaleras a alta intensidad para un cardio brutal sin equipamiento.",
      muscles: "Cuádriceps, Glúteos, Gemelos, Cardio",
      reps: "10-15 subidas continuas",
      difficulty: "Intermedio",
      tips: "Sube de dos en dos escalones para mayor activación de glúteos. Baja a ritmo moderado para recuperación activa.",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80",
      rest: 45,
      steps: ["Localiza una escalera de al menos 2 plantas.", "Sube a paso rápido o de 2 en 2 escalones.", "Al llegar arriba, baja caminando para recuperarte.", "Sin parar entre ciclos, repite 10-15 veces.", "Incorpora sprints en cada 3ª subida."],
      commonErrors: ["Bajar corriendo (riesgo de caídas).", "Agarrarse demasiado al pasamanos.", "No mirar los escalones por delante al subir."],
      safetyTips: ["Nunca bajes corriendo por las escaleras.", "Calzado con buen agarre es fundamental.", "Si hay vértigo, entrena con pausa en cada planta."],
      benefits: ["Accesible en cualquier edificio.", "Quema más calorías que correr en plano.", "Activa cuádriceps y glúteos intensamente."]
    }
  ],
  movilidad: [
    {
      id: "movilidad_rotacion_toracica",
      name: "Rotación Torácica con Apoyo",
      desc: "Movilidad de la columna dorsal para combatir la rigidez por trabajo de oficina.",
      muscles: "Músculos Paravertebrales, Costillas, Trapecio",
      reps: "2 series de 10 rotaciones por lado",
      difficulty: "Principiante",
      tips: "En cuadrupedia, lleva una mano detrás de la cabeza y rota el codo hacia el techo sin mover las caderas. Siente la apertura torácica.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
      rest: 30,
      steps: ["Cuadrupedia: rodillas bajo caderas, manos bajo hombros.", "Una mano detrás de la cabeza, codo apuntando al costado.", "Rota el codo hacia el techo siguiendo con la mirada.", "Mantén 1-2 segundos en el punto máximo de rotación.", "Regresa y repite, alternando lados."],
      commonErrors: ["Rotar la cadera en lugar de la columna torácica.", "Cuello tenso durante la rotación.", "Demasiado rápido sin sentir el movimiento."],
      safetyTips: ["Comienza con rotaciones pequeñas y aumenta el rango.", "No hay dolor en este ejercicio.", "El beneficio es acumulativo: hazlo diariamente."],
      benefits: ["Combate la rigidez de la columna dorsal.", "Mejora la mecánica de la sentadilla y el press.", "Reduce el dolor de espalda y cuello por sedentarismo."]
    },
    {
      id: "movilidad_cadera_paloma",
      name: "Estiramiento Paloma de Yoga",
      desc: "Liberación profunda del piriforme y la cadera para mejorar la flexión de la articulación.",
      muscles: "Piriforme, Glúteo Mayor, Rotadores de Cadera",
      reps: "2 series de 60-90 segundos por lado",
      difficulty: "Intermedio",
      tips: "La pierna delantera cruza en diagonal al frente. La trasera se extiende hacia atrás. Inclínate suavemente hacia adelante para más profundidad.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
      rest: 15,
      steps: ["Desde posición de perro boca abajo, lleva la rodilla derecha hacia la mano derecha.", "La espinilla se cruza en diagonal frente al cuerpo.", "Extiende la pierna izquierda hacia atrás completamente.", "Las caderas niveladas hacia el suelo.", "Inclínate hacia adelante sobre la pierna delantera y mantén."],
      commonErrors: ["Cadera que rota lateralmente.", "Tensión en la rodilla delantera.", "No mantener suficiente tiempo."],
      safetyTips: ["Si hay dolor en la rodilla, modifica con la figura 4 tumbado.", "Nunca fuerces la posición con dolor.", "Es uno de los mejores estiramientos de cadera."],
      benefits: ["Libera la tensión del piriforme.", "Mejora el rango de movimiento de la sentadilla.", "Esencial para sedentarios y ciclistas."]
    },
    {
      id: "movilidad_tobillo",
      name: "Movilidad de Tobillo",
      desc: "Movilización del tobillo que mejora la calidad de la sentadilla y reduce lesiones de rodilla.",
      muscles: "Tibial Anterior, Sóleo, Tendón de Aquiles",
      reps: "2 series de 10 repeticiones por lado",
      difficulty: "Principiante",
      tips: "Con el pie apoyado en el suelo, lleva la rodilla hacia adelante más allá de la punta del pie. Mantén el talón pegado al suelo.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
      rest: 20,
      steps: ["Arrodíllate con una pierna al frente, pie plano en el suelo.", "Lleva la rodilla hacia adelante en dirección al dedo pequeño.", "Mantén el talón en el suelo todo el tiempo.", "Regresa y repite 10 veces.", "Alterna con el tobillo en diferentes ángulos."],
      commonErrors: ["Talón que se levanta.", "Rodilla que colapsa hacia adentro.", "Movimiento demasiado rápido."],
      safetyTips: ["La movilidad de tobillo es el factor limitante de la sentadilla.", "Incorpora esto como calentamiento antes de sentadillas.", "El progreso puede ser lento, sé constante."],
      benefits: ["Mejora la profundidad de la sentadilla.", "Reduce el riesgo de lesiones de tobillo y rodilla.", "Imprescindible para deportes como basketball y fútbol."]
    },
    {
      id: "movilidad_hombro_apertura",
      name: "Apertura de Hombros con Banda",
      desc: "Movilización activa del hombro para mejorar la postura y liberar la tensión del pectoral.",
      muscles: "Pectoral, Deltoides, Bíceps Braquial",
      reps: "2 series de 10-15 repeticiones",
      difficulty: "Principiante",
      tips: "Sostén una banda elástica o palo con agarre amplio. Lleva el palo de delante hacia atrás sin doblar los codos.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80",
      rest: 20,
      steps: ["Sostén una banda elástica con agarre amplio frente al cuerpo.", "Brazos extendidos a lo largo del movimiento.", "Lleva los brazos hacia arriba y por encima de la cabeza.", "Continúa hacia atrás hasta la espalda.", "Regresa por el mismo recorrido."],
      commonErrors: ["Agarre demasiado estrecho.", "Doblar los codos durante el movimiento.", "Movimiento demasiado rápido."],
      safetyTips: ["Usa un agarre tan ancho como sea necesario.", "Nunca fuerces el rango: el dolor es señal de parar.", "Ideal para personas que pasan muchas horas sentadas."],
      benefits: ["Mejora la postura encorvada.", "Libera la tensión del pectoral.", "Pre-requisito para el press sobre la cabeza."]
    }
  ],
  funcional: [
    {
      id: "funcional_sentadilla_prensa",
      name: "Sentadilla con Press Overhead",
      desc: "Movimiento funcional compuesto que entrena la fuerza y estabilidad de cuerpo completo.",
      muscles: "Cuádriceps, Glúteos, Deltoides, Core",
      reps: "4 series de 10 repeticiones",
      difficulty: "Intermedio",
      tips: "Sostén mancuernas en los hombros. Al subir de la sentadilla, presiona las mancuernas sobre la cabeza en un movimiento fluido.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80",
      rest: 75,
      steps: ["Mancuernas en hombros con codos al frente.", "Baja en sentadilla profunda manteniendo el core activo.", "Al subir, presiona las mancuernas hacia arriba.", "Brazos completamente extendidos en la posición de pie.", "Baja las mancuernas al bajar a la siguiente sentadilla."],
      commonErrors: ["Presionar las mancuernas antes de subir completamente.", "Espalda que se arquea al presionar.", "Rodillas que colapsan durante la sentadilla."],
      safetyTips: ["Movilidad de hombros y tobillo necesaria antes.", "Empieza con peso muy ligero.", "Si hay dolor de hombro al presionar, consulta primero."],
      benefits: ["Activa más de 10 grupos musculares.", "Mejora la coordinación neuromuscular.", "Excelente para deportes de equipo."]
    },
    {
      id: "funcional_farmer_carry",
      name: "Farmer's Carry (Paseo del Granjero)",
      desc: "Caminar cargando pesos en ambas manos para desarrollar la fuerza de agarre y el core.",
      muscles: "Trapecio, Core, Antebrazos, Hombros",
      reps: "4 series de 20-30m",
      difficulty: "Principiante",
      tips: "Sostén mancuernas pesadas en ambas manos. Camina erguido, hombros atrás y abajo, mirando al frente.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80",
      rest: 60,
      steps: ["Levanta mancuernas pesadas de cada lado.", "Cuerpo completamente erguido, hombros retrasados.", "Camina pasos normales y controlados.", "Core activo durante toda la marcha.", "Deja las mancuernas con control al terminar."],
      commonErrors: ["Inclinarse a un lado.", "Hombros que se encogen hacia las orejas.", "Respiración contenida."],
      safetyTips: ["Empieza con pesos manejables.", "El suelo debe estar libre de obstáculos.", "Baja las mancuernas con control."],
      benefits: ["Desarrolla la fuerza de agarre.", "Activa el core de forma isométrica intensa.", "Mejora la postura y la marcha."]
    },
    {
      id: "funcional_turkish_getup",
      name: "Turkish Get-Up (TGU)",
      desc: "El ejercicio funcional más completo: levantarse del suelo al pie con una pesa rusa.",
      muscles: "Core, Hombro, Cadera, Estabilizadores completos",
      reps: "2-3 series de 3-5 repeticiones por lado",
      difficulty: "Avanzado",
      tips: "Realiza el movimiento en secuencia lenta y controlada. El kettlebell siempre apunta al techo sin moverse.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      rest: 90,
      steps: ["Tumbado de espaldas, kettlebell en mano derecha extendida al techo.", "Sube apoyando el codo izquierdo, luego la mano izquierda.", "Lleva la cadera al puente lateral.", "Lleva la rodilla izquierda debajo del cuerpo.", "Levántate manteniendo el kettlebell siempre al techo."],
      commonErrors: ["Mover el kettlebell de la posición vertical.", "Hacerlo demasiado rápido.", "Falta de control en alguna fase."],
      safetyTips: ["Aprende el patrón sin peso primero.", "Una sola repetición perfecta es mejor que 10 mal ejecutadas.", "Si el peso cae, déjalo caer a un lado, nunca sobre ti."],
      benefits: ["Integra la mayoría de patrones de movimiento humanos.", "Desarrolla la estabilidad del hombro.", "Excelente para mejorar la movilidad y la fuerza funcional."]
    },
    {
      id: "funcional_step_up",
      name: "Step Up con Mancuerna",
      desc: "Subir a un banco unilateralmente con carga para desarrollar fuerza funcional y equilibrio.",
      muscles: "Cuádriceps, Glúteos, Isquiotibiales, Core",
      reps: "3 series de 10 repeticiones por pierna",
      difficulty: "Principiante",
      tips: "Sube al banco empujando solo con la pierna delantera, sin impulso del pie trasero. La pierna subida hace todo el trabajo.",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
      rest: 60,
      steps: ["Parado frente a un banco o step estable.", "Sube el pie derecho al banco completamente plano.", "Empuja con el talón derecho para subir el cuerpo.", "El pie izquierdo sube al banco sin impulso.", "Baja el pie izquierdo primero y repite."],
      commonErrors: ["Usar el impulso del pie trasero para subir.", "Peso distribuido en la punta del pie.", "Banco demasiado alto para el nivel de fuerza actual."],
      safetyTips: ["El banco debe ser estable y no deslizarse.", "Empieza sin mancuernas para dominar el patrón.", "Altura del banco: la rodilla a 90° cuando el pie está arriba."],
      benefits: ["Movimiento completamente funcional del día a día.", "Corrige desequilibrios entre piernas.", "Mejora el equilibrio y la propiocepción."]
    }
  ],
  estiramientos: [
    {
      id: "estiramiento_cuadriceps",
      name: "Estiramiento de Cuádriceps",
      desc: "Estiramiento estático de pie para el músculo frontal del muslo, esencial después del día de piernas.",
      muscles: "Cuádriceps, Flexores de Cadera, Recto Femoral",
      reps: "2-3 series de 30-45 segundos por pierna",
      difficulty: "Principiante",
      tips: "Mantén las rodillas juntas al levantar el pie hacia el glúteo. Activa el abdomen para no arquear la espalda.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
      rest: 15,
      steps: [
        "Parado sobre una pierna, lleva el talón del pie contrario hacia el glúteo.",
        "Toma el tobillo con la mano del mismo lado y empuja suavemente.",
        "Mantén las rodillas juntas y el torso recto.",
        "Siente el estiramiento en la parte frontal del muslo.",
        "Mantén 30-45 segundos y cambia de pierna."
      ],
      commonErrors: [
        "Inclinar el torso hacia adelante.",
        "Separar las rodillas durante el estiramiento.",
        "Arquear excesivamente la zona lumbar."
      ],
      safetyTips: [
        "Apóyate en una pared si tienes problemas de equilibrio.",
        "No tires del pie con fuerza; el estiramiento debe ser suave.",
        "Si hay dolor en la rodilla, modifica el ángulo del pie."
      ],
      benefits: [
        "Reduce la tensión del cuádriceps post-entrenamiento.",
        "Previene el dolor de rodilla por acortamiento muscular.",
        "Mejora la flexibilidad para sentadillas más profundas."
      ]
    },
    {
      id: "estiramiento_isquiotibiales",
      name: "Estiramiento de Isquiotibiales",
      desc: "Estiramiento del bíceps femoral tumbado o de pie, fundamental para la cadena posterior y la salud lumbar.",
      muscles: "Isquiotibiales, Glúteo Mayor, Ciática",
      reps: "2-3 series de 30-45 segundos por pierna",
      difficulty: "Principiante",
      tips: "Lleva el pie hacia ti con una cinta o toalla si no llegas. La espalda debe permanecer lo más recta posible en todo momento.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
      rest: 15,
      steps: [
        "Tumbado boca arriba, levanta una pierna extendida hacia el techo.",
        "Toma el muslo, la pantorrilla o el pie con ambas manos.",
        "Tira suavemente de la pierna hacia tu cabeza manteniendo la rodilla estirada.",
        "La pierna de abajo permanece extendida en el suelo.",
        "Mantén 30-45 segundos y cambia de pierna."
      ],
      commonErrors: [
        "Doblar la rodilla durante el estiramiento.",
        "Levantar la cadera del suelo.",
        "Tirar con demasiada fuerza causando micro-lesiones."
      ],
      safetyTips: [
        "Si no llegas al pie, usa una banda elástica.",
        "El estiramiento debe ser incómodo pero nunca doloroso.",
        "Respira lentamente para facilitar la relajación muscular."
      ],
      benefits: [
        "Reduce el riesgo de lesión de isquiotibiales.",
        "Alivia el dolor de espalda baja por tensión posterior.",
        "Mejora la postura y la movilidad de la cadera."
      ]
    },
    {
      id: "estiramiento_pecho_hombro",
      name: "Apertura de Pecho y Hombros",
      desc: "Estiramiento de la musculatura anterior del tronco para corregir la postura encorvada por el trabajo de escritorio.",
      muscles: "Pectoral Mayor, Deltoides Anterior, Bíceps",
      reps: "2-3 series de 30 segundos por lado",
      difficulty: "Principiante",
      tips: "Apoya la mano en un marco de puerta o pared y rota el cuerpo hacia afuera. El codo debe estar a la altura del hombro.",
      image: "https://images.unsplash.com/photo-1566241477600-ac026ad43874?auto=format&fit=crop&w=600&q=80",
      rest: 15,
      steps: [
        "Parado junto a una pared, apoya la mano con el codo a 90°.",
        "El brazo forma una L con el codo a la altura del hombro.",
        "Gira el cuerpo hacia el lado contrario al brazo apoyado.",
        "Siente el estiramiento en el pecho y el hombro frontal.",
        "Mantén 30 segundos y cambia de lado."
      ],
      commonErrors: [
        "Codo demasiado alto por encima del hombro.",
        "Girar solo desde las caderas sin involucrar el torso.",
        "Mano abierta que no presiona contra la pared."
      ],
      safetyTips: [
        "Si hay dolor en el hombro, reduce la rotación.",
        "Ideal hacerlo antes del press de banca o cualquier empuje.",
        "Combina con respiraciones profundas para más relajación."
      ],
      benefits: [
        "Corrige la postura encorvada moderna.",
        "Reduce la tensión en el cuello y trapecios.",
        "Prepara los hombros para ejercicios de press y empuje."
      ]
    },
    {
      id: "estiramiento_cadera_flexores",
      name: "Estiramiento de Flexores de Cadera",
      desc: "En posición de caballero, libera los flexores de cadera acortados por el sedentarismo y el ciclismo.",
      muscles: "Psoas Ilíaco, Recto Femoral, Flexores de Cadera",
      reps: "2-3 series de 45 segundos por lado",
      difficulty: "Principiante",
      tips: "Desde la posición de estocada, baja la rodilla trasera al suelo. Empuja suavemente la cadera hacia adelante y abajo sintiendo el estiramiento profundo en la ingle.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
      rest: 15,
      steps: [
        "Arrodíllate en posición de caballero (una rodilla en el suelo).",
        "El pie delantero está plano en el suelo con la rodilla a 90°.",
        "Empuja suavemente la cadera hacia adelante y hacia abajo.",
        "Levanta el brazo del lado trasero hacia el techo para más profundidad.",
        "Mantén 45 segundos y cambia de lado."
      ],
      commonErrors: [
        "Arqueamiento excesivo de la espalda lumbar.",
        "Rodilla delantera que cae hacia adentro.",
        "No mantener el tiempo suficiente para relajación."
      ],
      safetyTips: [
        "Pon una almohadilla bajo la rodilla para más comodidad.",
        "El estiramiento se siente en la ingle delantera, no en la rodilla.",
        "Es uno de los más importantes para personas que trabajan sentados."
      ],
      benefits: [
        "Alivia el dolor lumbar crónico por psoas tenso.",
        "Mejora la extensión de cadera para sprint y carrera.",
        "Esencial para mejorar la postura sedentaria."
      ]
    },
    {
      id: "estiramiento_dorsal",
      name: "Estiramiento de Dorsal y Espalda",
      desc: "Estiramiento del latissimus dorsi colgado o con apoyo, ideal después de jalones y remos.",
      muscles: "Dorsal Ancho, Serrato, Costillas",
      reps: "2-3 series de 30-45 segundos por lado",
      difficulty: "Principiante",
      tips: "Agarra una barra o el marco de una puerta con una mano y lleva la cadera hacia afuera. Sentirás el costado completo estirarse.",
      image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80",
      rest: 20,
      steps: [
        "Agarra un soporte firme (barra, marco de puerta) con la mano derecha.",
        "Los pies en el suelo ligeramente por delante del soporte.",
        "Lleva la cadera y los hombros hacia la derecha alejándote del soporte.",
        "Siente el estiramiento a lo largo del costado izquierdo.",
        "Mantén 30-45 segundos y cambia de lado."
      ],
      commonErrors: [
        "No alejar suficientemente la cadera del soporte.",
        "Girar el torso en lugar de abrirse lateralmente.",
        "Agarre que resbala durante el estiramiento."
      ],
      safetyTips: [
        "Asegúrate de que el soporte aguante tu peso.",
        "Si cuelgas de barra, hazlo suavemente sin sacudidas.",
        "El estiramiento debe ir desde la axila hasta la cadera."
      ],
      benefits: [
        "Alivia la tensión dorsal post-entrenamiento.",
        "Mejora la movilidad de hombros y costillas.",
        "Reduce la sensación de compresión torácica."
      ]
    },
    {
      id: "estiramiento_gluteo_piriforme",
      name: "Estiramiento de Glúteo y Piriforme",
      desc: "Figura 4 tumbado para liberar el glúteo, el piriforme y aliviar la ciática con seguridad.",
      muscles: "Glúteo Mayor, Piriforme, Rotadores Externos",
      reps: "2-3 series de 60 segundos por lado",
      difficulty: "Principiante",
      tips: "Tumbado boca arriba, cruza el tobillo sobre la rodilla contraria y tira de ambas piernas hacia el pecho. La posición recuerda al número 4.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
      rest: 15,
      steps: [
        "Tumbado boca arriba, cruza el tobillo derecho sobre la rodilla izquierda.",
        "Sujeta el muslo izquierdo con ambas manos.",
        "Tira suavemente del muslo hacia tu pecho.",
        "Siente el estiramiento profundo en el glúteo derecho.",
        "Mantén 60 segundos y cambia de lado."
      ],
      commonErrors: [
        "No cruzar el tobillo correctamente sobre la rodilla.",
        "Levantar la cabeza del suelo por tensión.",
        "No tirar suficientemente para sentir el estiramiento."
      ],
      safetyTips: [
        "Si hay dolor de cadera al cruzar, reduce el ángulo.",
        "No hagas la versión sentada (paloma de yoga) si tienes dolor de rodilla.",
        "Este estiramiento también alivia la presión del nervio ciático."
      ],
      benefits: [
        "Alivia el síndrome del piriforme y la ciática.",
        "Mejora la rotación externa de cadera.",
        "Fundamental antes de sentadillas y carreras largas."
      ]
    },
    {
      id: "estiramiento_triceps_lateral",
      name: "Estiramiento de Tríceps y Lateral",
      desc: "Estiramiento vertical de la cara posterior del brazo y el costado, ideal post press y empujes.",
      muscles: "Tríceps, Deltoides Posterior, Serrato",
      reps: "2-3 series de 30 segundos por lado",
      difficulty: "Principiante",
      tips: "Lleva el codo hacia el techo detrás de la cabeza. Con la otra mano empuja suavemente el codo hacia abajo para profundizar el estiramiento.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
      rest: 15,
      steps: [
        "Levanta el brazo derecho y lleva la mano hacia la espalda alta.",
        "El codo apunta hacia el techo.",
        "Con la mano izquierda, empuja suavemente el codo derecho hacia abajo.",
        "Inclínate lateralmente hacia la izquierda para más profundidad.",
        "Mantén 30 segundos y cambia de lado."
      ],
      commonErrors: [
        "Tirar del codo con demasiada fuerza.",
        "No mantener el torso recto durante el estiramiento.",
        "Encorvar los hombros hacia arriba."
      ],
      safetyTips: [
        "Si hay dolor en el hombro, reduce el rango.",
        "El estiramiento debe sentirse en la parte trasera del brazo.",
        "Combina con rotaciones de muñeca para el antebrazo."
      ],
      benefits: [
        "Alivia la tensión del tríceps post press y empujes.",
        "Mejora la movilidad del hombro.",
        "Reduce el riesgo de tendinitis del tríceps."
      ]
    }
  ]
};

const OBJETIVOS = {
  perder_barriga: {
    title: "Perder Barriga",
    icon: "track_changes",
    coachAdvice: "El foco principal para deshacerse de la grasa visceral es una combinación de déficit calórico moderado junto con entrenamientos de intervalos que optimicen la quema de calorías post-ejercicio y aumenten la saciedad digestiva.",
    exercisePool: ["abs_plancha", "piernas_sentadillas", "pecho_flexiones", "abs_escaladores", "abs_giros", "abs_planchalateral"],
    smoothiePool: ["smoothie_green", "smoothie_pinacolada", "smoothie_citrus", "smoothie_papaya", "smoothie_matcha"],
    coachTip: "Sustituye la cena convencional 2 o 3 veces por semana por nuestro batido verde saciante y mantén tu plancha isométrica muy activa."
  },
  ganar_musculo: {
    title: "Ganar Músculo",
    icon: "fitness_center",
    coachAdvice: "La hipertrofia muscular exige estímulos de sobrecarga progresiva cerca del fallo muscular, combinado con un superávit energético rico en proteínas de excelente asimilación biológica para reconstruir fibras.",
    exercisePool: ["pecho_press_banca", "espalda_peso_muerto", "piernas_bulgaras", "biceps_barraz", "triceps_frances", "pecho_inclinado"],
    smoothiePool: ["smoothie_berry", "smoothie_choco", "smoothie_oats", "smoothie_nut", "smoothie_coffee"],
    coachTip: "Consume tu batido recomendado en la ventana de 45 minutos posterior a tu entrenamiento de fuerza para disparar el desarrollo muscular."
  },
  tonificar_cuerpo: {
    title: "Tonificar Cuerpo",
    icon: "accessibility_new",
    coachAdvice: "Tonificar es un proceso de recomposición corporal: ganar masa muscular magra a la vez que se oxida grasa de cobertura. Logra esto consumiendo carbohidratos complejos de absorción lenta y rutinas intensas de fuerza-resistencia.",
    exercisePool: ["piernas_sentadillas", "espalda_remo_mancuerna", "piernas_zancadas", "triceps_fondos", "pecho_aperturas", "biceps_martillo"],
    smoothiePool: ["smoothie_berry", "smoothie_oats", "smoothie_mango_turmeric", "smoothie_strawberry", "smoothie_matcha"],
    coachTip: "Entrena con cargas moderadas-altas con un rango alto de repeticiones y mantén una alimentación limpia hidratándote continuamente."
  },
  mejorar_resistencia: {
    title: "Mejorar Resistencia",
    icon: "directions_run",
    coachAdvice: "Para optimizar tu pulmón aeróbico, nos enfocaremos en circuitos de intervalos rítmicos controlados por tiempo y un aporte idóneo de carbohidratos de asimilación lenta para sostener el vigor sistémico.",
    exercisePool: ["pecho_flexiones", "abs_plancha", "piernas_zancadas", "abs_escaladores", "pecho_declinadas", "piernas_sentadillas"],
    smoothiePool: ["smoothie_oats", "smoothie_coffee", "smoothie_mango_turmeric", "smoothie_berry"],
    coachTip: "Configura el temporizador HIIT con intervalos de 40s de trabajo / 20s de descanso por 6 rondas. ¡La constancia creará tu pulmón de acero!"
  },
  bajar_peso: {
    title: "Bajar de Peso",
    icon: "trending_down",
    coachAdvice: "Bajar de peso de manera saludable se basa en un déficit calórico continuo y ejercicios multiarticulados globales que demanden alta energía y aceleren la oxidación lipídica natural.",
    exercisePool: ["piernas_sentadillas", "abs_plancha", "abs_elevaciones", "piernas_zancadas", "abs_escaladores", "espalda_lumbares"],
    smoothiePool: ["smoothie_strawberry", "smoothie_green", "smoothie_pinacolada", "smoothie_citrus", "smoothie_papaya", "smoothie_matcha"],
    coachTip: "La chía y el salvado hidratados de nuestros batidos saciantes se expanden en el estómago, bloqueando los antojos de dulces y picoteo por la tarde."
  },
  definir_abdomen: {
    title: "Definir Abdomen",
    icon: "grid_view",
    coachAdvice: "Los cuadros abdominales se esculpen fortaleciendo la pared profunda de tu núcleo mediante ejercicios anti-movimiento, pero se descubren reduciendo radicalmente el porcentaje de grasa corporal en cocina.",
    exercisePool: ["abs_crunch", "abs_plancha", "abs_elevaciones", "abs_giros", "abs_planchalateral", "abs_escaladores"],
    smoothiePool: ["smoothie_green", "smoothie_citrus", "smoothie_matcha", "smoothie_strawberry", "smoothie_papaya"],
    coachTip: "Evita azúcares refinados por completo. Al hacer planchas y elevaciones de piernas, concéntrate en apretar el abdomen como una armadura sólida."
  },
  aumentar_fuerza: {
    title: "Aumentar Fuerza",
    icon: "bolt",
    coachAdvice: "Construir fuerza pura requiere trabajar con levantamientos básicos multiarticulares a rangos bajos de 5-8 repeticiones con descansos largos (2-3 minutos) y nutrición densa hiperproteica e hidratación constante.",
    exercisePool: ["espalda_peso_muerto", "pecho_press_banca", "piernas_sentadillas", "espalda_remo_barra", "hombros_press", "biceps_barraz"],
    smoothiePool: ["smoothie_choco", "smoothie_nut", "smoothie_coffee", "smoothie_berry", "smoothie_mango_turmeric"],
    coachTip: "Sujeta las cargas pesadas de forma muy rígida. Una técnica impecable y firme protegerá tus articulaciones de sobrecargas."
  }
};


// ==========================================
// 2. STATE MANAGER & PERSISTENCE
// ==========================================

const State = {
  currentTab: 'inicio', // active SPA section
  activeMuscleGroup: 'pecho', // for Exercise Screen
  activeSmoothieTab: 'proteicos', // Smoothie Filter
  selectedGoal: null, // User target goal key
  
  // Daily deterministic randomized states (stored in localStorage)
  dailyPhrase: "",
  dailySmoothies: { proteicos: [], adelgazar: [] },
  dailyExercises: {}, // Map: muscle -> exercises array
  
  // Timer State
  timer: {
    intervalId: null,
    totalSeconds: 45, // default rest/countdown
    secondsLeft: 45,
    isRunning: false,
    soundOn: true,
    vibrateOn: true,
    
    // HIIT Config
    roundsTotal: 1, // default single countdown
    roundsCurrent: 1,
    workDuration: 45,
    restDuration: 15,
    currentPhase: 'work', // 'work' | 'rest'
  },

  activeObjetivosTab: 'objetivo',
  currentSmoothie: null,

  // Gamification & User Progression State (loaded from localStorage)
  userStats: {
    xp: 0,
    level: 1,
    streak: 0,
    maxStreak: 0,
    lastActiveDate: null,
    streakShieldAvailable: true,
    totalExercises: 0,
    totalSmoothies: 0,
    totalHIITSessions: 0,
    totalHIITSeconds: 0,
    goalsSet: 0,
    challengesCompleted: 0,
    muscleGroupsSet: [],
    smoothiesSet: [],
    unlockedBadges: [],
    todayActivity: {
      date: null,
      exercises: [],
      smoothies: [],
      smoothiesCat: [],
      hiitSessions: 0,
      hiitSeconds: 0,
      challengesCompleted: []
    }
  }
};

// Seeding standard data or loading from LocalStorage for the current day
function initDailyContent() {
  const todayStr = new Date().toDateString();
  const storedDate = localStorage.getItem('healthy_date');
  
  // Cache invalidation check: force refresh if the stored data contains old image placeholders
  let forceRefresh = false;
  if (storedDate === todayStr) {
    try {
      const storedSmoothies = JSON.parse(localStorage.getItem('healthy_smoothies'));
      const storedExercises = JSON.parse(localStorage.getItem('healthy_exercises'));
      
      // If the stored smoothies still reference the old local placeholders, force a clear
      if (storedSmoothies && storedSmoothies.proteicos && storedSmoothies.proteicos.length > 0) {
        if (storedSmoothies.proteicos[0].image.includes('smoothie_protein.png') || !storedSmoothies.proteicos[0].image.startsWith('http')) {
          forceRefresh = true;
        }
      }
      // If the stored exercises reference the old local placeholders, force a clear
      if (storedExercises && storedExercises.pecho && storedExercises.pecho.length > 0) {
        if (!storedExercises.pecho[0].image.startsWith('http')) {
          forceRefresh = true;
        }
      }
      // Also force refresh if new categories are missing from stored data
      if (storedSmoothies && !storedSmoothies.vegano) forceRefresh = true;
      if (storedSmoothies && !storedSmoothies.bajasCalorias) forceRefresh = true;
      if (storedSmoothies && !storedSmoothies.fibra) forceRefresh = true;
      if (storedExercises && !storedExercises.estiramientos) forceRefresh = true;
    } catch (e) {
      forceRefresh = true;
    }
  }
  
  if (storedDate === todayStr && !forceRefresh) {
    // Read from localStorage to keep stable throughout the day
    State.dailyPhrase = localStorage.getItem('healthy_phrase');
    State.dailySmoothies = JSON.parse(localStorage.getItem('healthy_smoothies'));
    State.dailyExercises = JSON.parse(localStorage.getItem('healthy_exercises'));
  } else {
    // Generate deterministic values for the day using a pseudo-random seed based on Date
    const seed = getDaySeed(todayStr);
    
    // 1. Pick daily phrase
    State.dailyPhrase = FRASES_MOTIVADORAS[Math.floor(seed % FRASES_MOTIVADORAS.length)];
    
    // 2. Pick randomized smoothies per category (all BATIDOS categories!)
    Object.keys(BATIDOS).forEach((cat, index) => {
      State.dailySmoothies[cat] = shuffleArray(BATIDOS[cat], seed + index);
    });

    // 3. Pick 3 randomized exercises per muscle group (richer library!)
    Object.keys(EJERCICIOS).forEach((muscle, index) => {
      State.dailyExercises[muscle] = shuffleArray(EJERCICIOS[muscle], seed + index).slice(0, 3);
    });
    
    // Save to localStorage
    localStorage.setItem('healthy_date', todayStr);
    localStorage.setItem('healthy_phrase', State.dailyPhrase);
    localStorage.setItem('healthy_smoothies', JSON.stringify(State.dailySmoothies));
    localStorage.setItem('healthy_exercises', JSON.stringify(State.dailyExercises));
  }
}

// Pseudo-random seed generation based on date string
function getDaySeed(dateStr) {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = dateStr.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

// Seed offset helper to distinguish seed for each specific goal
function getGoalSeedOffset(goalKey) {
  const keys = Object.keys(OBJETIVOS);
  return keys.indexOf(goalKey) * 15;
}

// Deterministic array shuffler using a numeric seed
function shuffleArray(array, seed) {
  let arr = [...array];
  let m = arr.length, t, i;
  while (m) {
    i = Math.floor(random(seed++) * m--);
    t = arr[m];
    arr[m] = arr[i];
    arr[i] = t;
  }
  return arr;
}

// Simple seeded LCG random number generator
function random(seed) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}


// ==========================================
// 3. SPA NAVIGATOR (Routing Controller)
// ==========================================

function navigateTo(tabName) {
  State.currentTab = tabName;
  
  // Update SPA screen visibility
  document.querySelectorAll('.spa-screen').forEach(screen => {
    screen.classList.remove('active');
  });
  
  const targetScreen = document.getElementById(`screen-${tabName}`);
  if (targetScreen) {
    targetScreen.classList.add('active');
    // Scroll to top of the content
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  
  // Render specific content if required
  if (tabName === 'batidos') {
    renderSmoothies();
  } else if (tabName === 'ejercicios') {
    renderExercises();
  } else if (tabName === 'objetivos') {
    renderGoals();
  } else if (tabName === 'inicio') {
    renderInicio();
  }
  
  // Update navigation bar active states
  document.querySelectorAll('nav a, nav button').forEach(el => {
    el.classList.remove('bg-primary-container', 'text-on-primary-container', 'shadow-sm');
    el.classList.add('text-on-surface-variant');
  });
  
  const activeNavBtn = document.querySelector(`nav [data-nav="${tabName}"]`);
  if (activeNavBtn) {
    activeNavBtn.classList.remove('text-on-surface-variant');
    activeNavBtn.classList.add('bg-primary-container', 'text-on-primary-container', 'shadow-sm');
  }
}


// ==========================================
// 4. SCREEN RENDERING LOGIC
// ==========================================

// Screen: Inicio
function renderInicio() {
  const phraseEl = document.getElementById('inicio-phrase');
  if (phraseEl && phraseEl.innerText !== State.dailyPhrase) {
    phraseEl.innerText = `“${State.dailyPhrase}”`;
    phraseEl.classList.remove('phrase-fade-in');
    void phraseEl.offsetWidth; // trigger reflow
    phraseEl.classList.add('phrase-fade-in');
  }
  renderStreakWidget();
  updateXPBar();
  renderDailyChallenges();
  renderTodaySummary();
}

// Screen: Smoothies
function renderSmoothies() {
  const container = document.getElementById('smoothies-list');
  if (!container) return;
  
  // Get from full BATIDOS library (all items) filtered by tab
  const catKey = State.activeSmoothieTab;
  const sourceArr = BATIDOS[catKey] || [];
  // Use the daily-seeded shuffle order but show all (or up to 8) for current category
  const selectedSmoothies = (State.dailySmoothies[catKey] || sourceArr).slice(0, 8);
  container.innerHTML = '';
  
  if (selectedSmoothies.length === 0) {
    container.innerHTML = `<p class="text-center text-on-surface-variant font-medium p-8">No hay batidos disponibles en esta categoría.</p>`;
    return;
  }
  
  selectedSmoothies.forEach(smoothie => {
    const card = document.createElement('div');
    card.className = 'bg-surface-container-lowest rounded-[24px] premium-card-shadow overflow-hidden flex flex-col active-scale hover-scale cursor-pointer';
    card.onclick = () => openSmoothieModal(smoothie);
    
    card.innerHTML = `
      <div class="relative h-48 w-full bg-surface-container-low">
        <img alt="${smoothie.name}" class="w-full h-full object-cover" src="${smoothie.image}" loading="lazy"/>
        <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
          <span class="text-[11px] font-extrabold text-primary uppercase tracking-wide">${smoothie.tag}</span>
        </div>
        ${smoothie.prepTime ? `<div class="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full text-white flex items-center gap-1">
          <span class="material-symbols-outlined text-[14px]">schedule</span>
          <span class="text-[11px] font-bold">${smoothie.prepTime}</span>
        </div>` : ''}
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-start mb-2">
            <h3 class="text-[19px] font-bold text-primary leading-tight">${smoothie.name}</h3>
            <span class="material-symbols-outlined text-[20px] text-primary/70 material-symbols-fill" style="font-variation-settings: 'FILL' 1;">star</span>
          </div>
          <div class="flex gap-3 mb-4 mt-3 flex-wrap">
            <div class="flex flex-col">
              <span class="text-[10px] text-on-surface-variant/80 font-medium">Calorías</span>
              <span class="text-[14px] font-bold text-primary">${smoothie.calories} kcal</span>
            </div>
            <div class="w-px h-8 bg-outline-variant/60"></div>
            <div class="flex flex-col">
              <span class="text-[10px] text-on-surface-variant/80 font-medium">Proteína</span>
              <span class="text-[14px] font-bold text-primary">${smoothie.protein}g</span>
            </div>
            <div class="w-px h-8 bg-outline-variant/60"></div>
            <div class="flex flex-col">
              <span class="text-[10px] text-on-surface-variant/80 font-medium">Carbs</span>
              <span class="text-[14px] font-bold text-primary">${smoothie.carbs || 0}g</span>
            </div>
            <div class="w-px h-8 bg-outline-variant/60"></div>
            <div class="flex flex-col">
              <span class="text-[10px] text-on-surface-variant/80 font-medium">Grasas</span>
              <span class="text-[14px] font-bold text-primary">${smoothie.fat}g</span>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5 pt-2">
          ${smoothie.ingredients.slice(0, 3).map(ing => {
            const shortIng = ing.replace(/^\d+g?\s*(de\s*)?|1\s*(scoop|taza|rama|rodaja)\s*(de\s*)?/i, '').split(' ')[0];
            return `<span class="px-2.5 py-0.5 bg-surface-container-low rounded-full text-[12px] text-secondary font-medium">${shortIng}</span>`;
          }).join('')}
          ${smoothie.ingredients.length > 3 ? `<span class="px-2 py-0.5 bg-surface-container rounded-full text-[11px] text-on-surface-variant font-bold">+${smoothie.ingredients.length - 3}</span>` : ''}
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function switchSmoothieTab(tabType) {
  State.activeSmoothieTab = tabType;
  
  // Highlight correct tab button
  document.querySelectorAll('#smoothies-tabs button').forEach(btn => {
    btn.classList.remove('active-tab');
    btn.classList.add('text-on-surface-variant');
  });
  
  const activeBtn = document.getElementById(`smoothies-tab-${tabType}`);
  if (activeBtn) {
    activeBtn.classList.remove('text-on-surface-variant');
    activeBtn.classList.add('active-tab');
  }
  
  renderSmoothies();
}

function openSmoothieModal(smoothie) {
  const modal = document.getElementById('smoothie-detail-modal');
  if (!modal) return;
  
  State.currentSmoothie = smoothie;
  
  document.getElementById('modal-smoothie-name').innerText = smoothie.name;
  document.getElementById('modal-smoothie-calories').innerText = `${smoothie.calories} kcal`;
  document.getElementById('modal-smoothie-protein').innerText = `${smoothie.protein}g`;
  document.getElementById('modal-smoothie-fat').innerText = `${smoothie.fat}g`;
  const carbsEl = document.getElementById('modal-smoothie-carbs');
  if (carbsEl) carbsEl.innerText = `${smoothie.carbs || 0}g`;
  document.getElementById('modal-smoothie-tag').innerText = smoothie.tag;
  document.getElementById('modal-smoothie-benefits').innerText = smoothie.benefits;
  document.getElementById('modal-smoothie-image').src = smoothie.image;
  
  // Ingredients
  const ingList = document.getElementById('modal-smoothie-ingredients');
  ingList.innerHTML = '';
  smoothie.ingredients.forEach(ing => {
    const li = document.createElement('label');
    li.className = 'flex items-center gap-3 p-3 bg-surface-container-low rounded-[14px] cursor-pointer active-scale transition-all duration-150';
    li.innerHTML = `
      <input type="checkbox" class="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary focus:ring-offset-0" />
      <span class="text-body-md text-on-surface font-medium">${ing}</span>
    `;
    ingList.appendChild(li);
  });

  // Preparation steps
  const prepContainer = document.getElementById('modal-smoothie-preparation');
  const prepSection = document.getElementById('modal-smoothie-prep-section');
  if (prepContainer && prepSection) {
    if (smoothie.preparation && smoothie.preparation.length > 0) {
      prepSection.classList.remove('hidden');
      prepContainer.innerHTML = '';
      smoothie.preparation.forEach((step, i) => {
        const stepEl = document.createElement('div');
        stepEl.className = 'flex gap-3 items-start p-2.5';
        stepEl.innerHTML = `
          <div class="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
            <span class="text-white text-[11px] font-bold">${i + 1}</span>
          </div>
          <p class="text-[13px] text-on-surface font-medium leading-relaxed">${step}</p>
        `;
        prepContainer.appendChild(stepEl);
      });
    } else {
      prepSection.classList.add('hidden');
    }
  }

  // Tips & Variants
  const extrasSection = document.getElementById('modal-smoothie-extras-section');
  if (extrasSection) {
    const hasTips = smoothie.tips && smoothie.tips.length > 0;
    const hasVariants = smoothie.variants && smoothie.variants.length > 0;
    if (hasTips || hasVariants) {
      extrasSection.classList.remove('hidden');
      const tipsEl = document.getElementById('modal-smoothie-tips');
      const tipsBlock = document.getElementById('modal-smoothie-tips-block');
      if (tipsEl && tipsBlock) {
        if (hasTips) {
          tipsBlock.classList.remove('hidden');
          tipsEl.innerHTML = smoothie.tips.map(t => `<li class="text-[13px] text-amber-900 font-medium flex gap-2 items-start"><span class="text-amber-600 flex-shrink-0 mt-0.5">•</span>${t}</li>`).join('');
        } else {
          tipsBlock.classList.add('hidden');
        }
      }
      const variantsEl = document.getElementById('modal-smoothie-variants');
      const variantsBlock = document.getElementById('modal-smoothie-variants-block');
      if (variantsEl && variantsBlock) {
        if (hasVariants) {
          variantsBlock.classList.remove('hidden');
          variantsEl.innerHTML = smoothie.variants.map(v => `<li class="text-[13px] text-emerald-900 font-medium flex gap-2 items-start"><span class="text-emerald-600 flex-shrink-0 mt-0.5">→</span>${v}</li>`).join('');
        } else {
          variantsBlock.classList.add('hidden');
        }
      }
    } else {
      extrasSection.classList.add('hidden');
    }
  }
  
  modal.style.display = 'flex';
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // block screen scroll
}

function closeSmoothieModal() {
  const modal = document.getElementById('smoothie-detail-modal');
  if (modal) {
    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 250);
    document.body.style.overflow = '';
  }
}

// Screen: Exercises
function renderExercises() {
  const container = document.getElementById('exercises-list');
  if (!container) return;
  
  const exercises = State.dailyExercises[State.activeMuscleGroup] || [];
  container.innerHTML = '';
  
  if (exercises.length === 0) {
    container.innerHTML = `<p class="text-center text-on-surface-variant font-medium p-8">No hay ejercicios asignados hoy para este músculo.</p>`;
    return;
  }
  
  exercises.forEach(ex => {
    const card = document.createElement('div');
    card.className = 'bg-surface-container-lowest rounded-[24px] premium-card-shadow overflow-hidden border border-surface-container-highest/60 flex flex-col active-scale hover-scale mb-6';
    
    const stepsHtml = ex.steps ? ex.steps.map((s, i) => `
      <div class="flex gap-3 items-start">
        <div class="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
          <span class="text-white text-[11px] font-bold">${i + 1}</span>
        </div>
        <p class="text-[13px] text-on-surface font-medium leading-relaxed">${s}</p>
      </div>
    `).join('') : '';

    const errorsHtml = ex.commonErrors ? ex.commonErrors.map(e => `
      <div class="flex gap-2 items-start">
        <span class="material-symbols-outlined text-red-500 text-[16px] mt-0.5 flex-shrink-0">close</span>
        <p class="text-[12px] text-on-surface-variant font-medium leading-relaxed">${e}</p>
      </div>
    `).join('') : '';

    const safetyHtml = ex.safetyTips ? ex.safetyTips.map(s => `
      <div class="flex gap-2 items-start">
        <span class="material-symbols-outlined text-amber-500 text-[16px] mt-0.5 flex-shrink-0">warning</span>
        <p class="text-[12px] text-on-surface-variant font-medium leading-relaxed">${s}</p>
      </div>
    `).join('') : '';

    const benefitsHtml = ex.benefits ? ex.benefits.map(b => `
      <div class="flex gap-2 items-start">
        <span class="material-symbols-outlined text-emerald-500 text-[16px] mt-0.5 flex-shrink-0">check_circle</span>
        <p class="text-[12px] text-on-surface-variant font-medium leading-relaxed">${b}</p>
      </div>
    `).join('') : '';

    const richDetailsId = `rich-details-${ex.id}`;
    
    card.innerHTML = `
      <div class="relative aspect-[16/9] w-full bg-surface-container-low cursor-zoom-in" onclick="openLightbox('${ex.image}', '${ex.name}')">
        <img alt="${ex.name}" class="w-full h-full object-cover" src="${ex.image}" loading="lazy"/>
        <div class="absolute top-4 right-4 bg-primary/80 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
          <span class="text-[11px] font-extrabold text-white uppercase tracking-wide">${ex.difficulty}</span>
        </div>
        <div class="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm p-1.5 rounded-full text-white">
          <span class="material-symbols-outlined text-[18px]">zoom_in</span>
        </div>
      </div>
      <div class="p-6">
        <div class="flex justify-between items-start mb-2">
          <div>
            <h3 class="text-headline-md font-bold text-primary mb-1">${ex.name}</h3>
            <p class="text-body-md text-on-surface-variant/90 leading-relaxed font-medium">${ex.desc}</p>
          </div>
          <button class="p-2 text-primary hover:bg-primary/5 rounded-full transition-colors active-scale">
            <span class="material-symbols-outlined text-[24px] material-symbols-fill" style="font-variation-settings: 'FILL' 1;">favorite</span>
          </button>
        </div>
        
        <!-- Details Bento -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          <div class="space-y-3">
            <div class="flex items-center gap-3 p-3.5 bg-surface-container-low rounded-[18px]">
              <div class="w-9 h-9 rounded-xl bg-surface-container-highest/80 flex items-center justify-center text-primary">
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">bubble</span>
              </div>
              <div>
                <p class="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Músculos clave</p>
                <p class="text-body-md text-primary font-bold leading-tight mt-0.5">${ex.muscles}</p>
              </div>
            </div>
            <div class="flex items-center gap-3 p-3.5 bg-surface-container-low rounded-[18px]">
              <div class="w-9 h-9 rounded-xl bg-surface-container-highest/80 flex items-center justify-center text-primary">
                <span class="material-symbols-outlined text-[20px]">repeat</span>
              </div>
              <div>
                <p class="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Recomendación Pro</p>
                <p class="text-body-md text-primary font-bold leading-tight mt-0.5">${ex.reps}</p>
              </div>
            </div>
          </div>
          <div class="bg-primary-container/5 border border-primary-container/10 p-4 rounded-[18px] text-primary flex flex-col justify-center">
            <span class="text-[11px] font-extrabold text-primary uppercase tracking-widest mb-1.5">Técnica Profesional</span>
            <p class="text-[13px] font-medium leading-relaxed italic text-primary-container/100">
              "${ex.tips}"
            </p>
          </div>
        </div>

        <!-- Rich Details Accordion -->
        ${(stepsHtml || errorsHtml || safetyHtml || benefitsHtml) ? `
        <div class="mt-5">
          <button onclick="toggleExerciseDetails('${richDetailsId}')" 
                  class="w-full flex items-center justify-between p-3.5 bg-surface-container-low rounded-[16px] text-primary font-bold text-[13px] hover:bg-surface-container transition-colors active-scale">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px]">school</span>
              Guía Técnica Completa
            </div>
            <span class="material-symbols-outlined text-[20px] transition-transform duration-300" id="icon-${richDetailsId}">expand_more</span>
          </button>
          <div id="${richDetailsId}" class="hidden mt-3 space-y-4 overflow-hidden transition-all duration-300">
            ${stepsHtml ? `
            <div class="p-4 bg-surface-container-low rounded-[16px]">
              <p class="text-[11px] font-extrabold text-primary uppercase tracking-widest mb-3">Ejecución paso a paso</p>
              <div class="space-y-2.5">${stepsHtml}</div>
            </div>` : ''}
            ${benefitsHtml ? `
            <div class="p-4 bg-emerald-50 rounded-[16px]">
              <p class="text-[11px] font-extrabold text-emerald-700 uppercase tracking-widest mb-3">Beneficios clave</p>
              <div class="space-y-2">${benefitsHtml}</div>
            </div>` : ''}
            ${errorsHtml ? `
            <div class="p-4 bg-red-50 rounded-[16px]">
              <p class="text-[11px] font-extrabold text-red-600 uppercase tracking-widest mb-3">Errores frecuentes a evitar</p>
              <div class="space-y-2">${errorsHtml}</div>
            </div>` : ''}
            ${safetyHtml ? `
            <div class="p-4 bg-amber-50 rounded-[16px]">
              <p class="text-[11px] font-extrabold text-amber-600 uppercase tracking-widest mb-3">Seguridad y precauciones</p>
              <div class="space-y-2">${safetyHtml}</div>
            </div>` : ''}
          </div>
        </div>` : ''}
        
        <div class="flex gap-3 mt-6">
          <button id="btn-complete-${ex.id}"
                  onclick="markExerciseCompleteFromUI('${ex.id}', '${State.activeMuscleGroup}')"
                  title="${isExerciseDoneToday(ex.id) ? 'Completado hoy ✓' : 'Marcar como completado'}"
                  class="w-12 h-12 rounded-[14px] flex items-center justify-center flex-shrink-0 border-2 transition-all active-scale ${isExerciseDoneToday(ex.id) ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-surface-container-low border-outline-variant/50 text-on-surface-variant hover:border-emerald-400 hover:text-emerald-600'}">
            <span class="material-symbols-outlined text-[22px]" style="font-variation-settings:'FILL' 1;">${isExerciseDoneToday(ex.id) ? 'check_circle' : 'check'}</span>
          </button>
          <button class="flex-1 py-4 bg-primary text-white rounded-[16px] font-bold text-label-md flex items-center justify-center gap-2 hover:opacity-95 transition-all active-scale"
                  onclick="startTimerSession(${ex.rest}, '${ex.name}')">
            <span class="material-symbols-outlined text-[20px]">play_circle</span>
            Iniciar (${ex.rest}s descanso)
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function toggleExerciseDetails(id) {
  const el = document.getElementById(id);
  const icon = document.getElementById(`icon-${id}`);
  if (!el) return;
  if (el.classList.contains('hidden')) {
    el.classList.remove('hidden');
    if (icon) icon.style.transform = 'rotate(180deg)';
  } else {
    el.classList.add('hidden');
    if (icon) icon.style.transform = 'rotate(0deg)';
  }
}



function selectMuscleGroup(muscle) {
  State.activeMuscleGroup = muscle;
  
  // Highlight muscle tab button
  document.querySelectorAll('#muscle-groups-grid button').forEach(btn => {
    btn.classList.remove('bg-primary-container', 'text-on-primary-container');
    btn.classList.add('bg-surface-container-lowest', 'border-outline-variant', 'text-on-surface-variant');
  });
  
  const activeBtn = document.getElementById(`btn-muscle-${muscle}`);
  if (activeBtn) {
    activeBtn.classList.remove('bg-surface-container-lowest', 'border-outline-variant', 'text-on-surface-variant');
    activeBtn.classList.add('bg-primary-container', 'text-on-primary-container');
  }
  
  renderExercises();
}

// Lightbox
function openLightbox(imgSrc, title) {
  const lightbox = document.getElementById('lightbox-modal');
  if (!lightbox) return;
  
  document.getElementById('lightbox-img').src = imgSrc;
  document.getElementById('lightbox-title').innerText = title;
  
  lightbox.classList.add('active');
  lightbox.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox-modal');
  if (lightbox) {
    lightbox.classList.remove('active');
    setTimeout(() => { lightbox.style.display = 'none'; }, 250);
    document.body.style.overflow = '';
  }
}

// Screen: Goals Coach (Alternates exercises and smoothies dynamically daily!)
function renderGoals() {
  const container = document.getElementById('goals-grid');
  if (!container) return;
  
  container.innerHTML = '';
  
  Object.keys(OBJETIVOS).forEach(key => {
    const goal = OBJETIVOS[key];
    const isSelected = State.selectedGoal === key;
    
    const btn = document.createElement('button');
    btn.className = `flex flex-col items-center justify-center gap-2.5 p-4.5 rounded-[22px] border transition-all active-scale hover-scale ${
      isSelected 
      ? 'bg-primary-container text-on-primary-container border-primary-container shadow-sm'
      : 'bg-surface-container-lowest border-outline-variant/60 text-on-surface-variant hover:bg-surface-container-low'
    }`;
    btn.onclick = () => selectGoal(key);
    
    btn.innerHTML = `
      <span class="material-symbols-outlined text-[26px] ${isSelected ? 'material-symbols-fill' : ''}">${goal.icon}</span>
      <span class="text-[13px] font-bold tracking-tight">${goal.title}</span>
    `;
    container.appendChild(btn);
  });
  
  // Show/Hide coach recommendations dashboard
  const coachDashboard = document.getElementById('coach-dashboard');
  if (State.selectedGoal) {
    const goalData = OBJETIVOS[State.selectedGoal];
    coachDashboard.style.display = 'block';
    
    document.getElementById('coach-title').innerText = `Plan Digital: ${goalData.title}`;
    document.getElementById('coach-advice').innerText = goalData.coachAdvice;
    document.getElementById('coach-tip').innerText = `"${goalData.coachTip}"`;
    
    // Dynamic seeded selection for this goal for today
    const todayStr = new Date().toDateString();
    const seed = getDaySeed(todayStr) + getGoalSeedOffset(State.selectedGoal);
    
    // Pick 1 dynamic recommended smoothie from the pool
    const selectedSmoothieId = shuffleArray(goalData.smoothiePool, seed)[0];
    // Search across ALL BATIDOS categories
    let smoothie = null;
    Object.keys(BATIDOS).forEach(cat => {
      if (!smoothie) smoothie = BATIDOS[cat].find(b => b.id === selectedSmoothieId);
    });
    
    const smoothieContainer = document.getElementById('coach-smoothie-card');
    smoothieContainer.innerHTML = '';
    
    if (smoothie) {
      const sCard = document.createElement('div');
      sCard.className = 'flex items-center gap-4 p-4 bg-surface-container-low rounded-[20px] cursor-pointer hover:bg-surface-container transition-colors active-scale';
      sCard.onclick = () => openSmoothieModal(smoothie);
      sCard.innerHTML = `
        <div class="w-16 h-16 rounded-[14px] bg-surface-container-highest overflow-hidden flex-shrink-0">
          <img alt="${smoothie.name}" class="w-full h-full object-cover" src="${smoothie.image}"/>
        </div>
        <div class="flex-1">
          <h4 class="text-[15px] font-bold text-primary">${smoothie.name}</h4>
          <p class="text-[12px] text-on-surface-variant font-medium">${smoothie.calories} kcal • ${smoothie.protein}g Proteína</p>
        </div>
        <span class="material-symbols-outlined text-outline">chevron_right</span>
      `;
      smoothieContainer.appendChild(sCard);
    }
    
    // Pick 3 dynamic recommended exercises from the pool
    const selectedExerciseIds = shuffleArray(goalData.exercisePool, seed).slice(0, 3);
    const exercisesContainer = document.getElementById('coach-exercises-list');
    exercisesContainer.innerHTML = '';
    
    selectedExerciseIds.forEach(exId => {
      // Find exercise in global list
      let exercise = null;
      Object.keys(EJERCICIOS).forEach(m => {
        const found = EJERCICIOS[m].find(e => e.id === exId);
        if (found) exercise = found;
      });
      
      if (exercise) {
        const exCard = document.createElement('div');
        exCard.className = 'flex items-center gap-4 p-4 bg-surface-container-low rounded-[20px] border border-outline-variant/10 cursor-pointer hover:bg-surface-container transition-colors active-scale';
        exCard.onclick = () => {
          // Open Lightbox to inspect technique directly!
          openLightbox(exercise.image, exercise.name);
        };
        exCard.innerHTML = `
          <div class="w-16 h-16 rounded-[14px] bg-surface-container-highest overflow-hidden flex-shrink-0">
            <img alt="${exercise.name}" class="w-full h-full object-cover" src="${exercise.image}"/>
          </div>
          <div class="flex-1">
            <h4 class="text-[15px] font-bold text-primary leading-tight">${exercise.name}</h4>
            <p class="text-[12px] text-on-surface-variant font-semibold mt-0.5">${exercise.difficulty} • ${exercise.reps}</p>
          </div>
          <span class="material-symbols-outlined text-outline">zoom_in</span>
        `;
        exercisesContainer.appendChild(exCard);
      }
    });
    
  } else {
    coachDashboard.style.display = 'none';
  }
}

function selectGoal(key) {
  State.selectedGoal = key;

  // Track first goal for badge
  if (State.userStats.goalsSet === 0) {
    State.userStats.goalsSet = 1;
    checkAndAwardBadges();
    saveUserStats();
  }

  renderGoals();

  // Smoothly scroll down to coach dashboard
  setTimeout(() => {
    const dashboard = document.getElementById('coach-dashboard');
    if (dashboard) {
      dashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 100);
}


// ==========================================
// 5. TIMER ENGINE (HIIT / Countdown)
// ==========================================

// Configures and links an exercise rest directly to the HIIT timer page
function startTimerSession(seconds, exerciseName) {
  // Pause any active timer
  pauseTimer();
  
  // Load exercise rest time
  State.timer.secondsLeft = seconds;
  State.timer.totalSeconds = seconds;
  State.timer.roundsTotal = 1;
  State.timer.roundsCurrent = 1;
  State.timer.currentPhase = 'work';
  
  // Switch to Timer tab
  navigateTo('contador');
  
  // Render timer displays
  updateTimerDisplay();
  
  // Pre-fill picker duration
  const pickerInput = document.getElementById('picker-duration');
  if (pickerInput) pickerInput.innerText = seconds;
  
  // Update round description text
  const labelEl = document.getElementById('timer-round-label');
  if (labelEl) labelEl.innerText = `RECUPERACIÓN`;
  const descEl = document.getElementById('timer-desc-label');
  if (descEl) descEl.innerText = exerciseName.toUpperCase();
}

function updateTimerDisplay() {
  const displayVal = document.getElementById('timer-countdown-text');
  if (!displayVal) return;
  
  const minutes = Math.floor(State.timer.secondsLeft / 60);
  const seconds = State.timer.secondsLeft % 60;
  displayVal.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  
  // Update circular Progress bar (SVG)
  const circle = document.getElementById('timer-progress-ring');
  if (circle) {
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    
    // Set circle circumference variables
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    
    const progress = State.timer.secondsLeft / State.timer.totalSeconds;
    const offset = circumference * (1 - progress);
    
    circle.style.strokeDashoffset = offset;
    
    // Sincronizar colores con el estado
    circle.className.baseVal = "timer-ring-active " + 
      (State.timer.isRunning 
        ? (State.timer.currentPhase === 'work' ? 'work-state' : 'rest-state')
        : 'paused-state');
  }
}

function startTimer() {
  if (State.timer.isRunning) return;
  
  State.timer.isRunning = true;
  
  // Play dynamic starter click sound to engage audio context on iOS/Android
  enableAudioContext();
  playSynthesizedBeep(440, 0.08); // dynamic soft start tick
  
  State.timer.intervalId = setInterval(() => {
    if (State.timer.secondsLeft > 0) {
      State.timer.secondsLeft--;
      updateTimerDisplay();
    } else {
      handleTimerExpiration();
    }
  }, 1000);
  
  // Update state colors on visual progress ring immediately
  updateTimerDisplay();
  
  // Update control button visuals
  toggleTimerControlButtons(true);
}

function pauseTimer() {
  if (!State.timer.isRunning) return;
  
  State.timer.isRunning = false;
  clearInterval(State.timer.intervalId);
  State.timer.intervalId = null;
  
  updateTimerDisplay();
  toggleTimerControlButtons(false);
}

function resetTimer() {
  pauseTimer();
  
  State.timer.secondsLeft = State.timer.totalSeconds;
  State.timer.roundsCurrent = 1;
  State.timer.currentPhase = 'work';
  
  const labelEl = document.getElementById('timer-round-label');
  if (labelEl) labelEl.innerText = `COUNTDOWN`;
  
  const descEl = document.getElementById('timer-desc-label');
  if (descEl) descEl.innerText = `PREPARADO`;
  
  updateTimerDisplay();
}

function toggleTimerControlButtons(running) {
  const playBtn = document.getElementById('btn-timer-play');
  const pauseBtn = document.getElementById('btn-timer-pause');
  
  if (playBtn && pauseBtn) {
    if (running) {
      playBtn.classList.add('opacity-50', 'pointer-events-none');
      pauseBtn.classList.remove('opacity-50', 'pointer-events-none');
    } else {
      playBtn.classList.remove('opacity-50', 'pointer-events-none');
      pauseBtn.classList.add('opacity-50', 'pointer-events-none');
    }
  }
}

// Adjust timer duration with +/- tactile controls
function adjustPicker(amount) {
  if (State.timer.isRunning) return;
  
  let currentVal = parseInt(document.getElementById('picker-duration').innerText);
  currentVal = Math.max(5, currentVal + amount); // clamp minimum to 5s
  
  document.getElementById('picker-duration').innerText = currentVal;
  
  // Update countdown defaults
  State.timer.totalSeconds = currentVal;
  State.timer.secondsLeft = currentVal;
  
  updateTimerDisplay();
}

// Visual and sound response at 0
function handleTimerExpiration() {
  pauseTimer();

  // Track HIIT session completion
  markHIITCompleted(State.timer.totalSeconds);

  // 1. Play professional sound
  triggerAlarmSound();

  // 2. Trigger vibration in mobile devices (iOS/Android compatible)
  if (State.timer.vibrateOn && navigator.vibrate) {
    navigator.vibrate([200, 100, 200, 100, 300]);
  }

  // 3. Show visually appealing overlay alert with pulses
  showAlarmOverlay();
}

// Overlay popup alert
function showAlarmOverlay() {
  const overlay = document.getElementById('timer-alarm-overlay');
  if (!overlay) return;
  
  overlay.style.display = 'flex';
  overlay.classList.add('active');
  document.body.classList.add('alarm-flashing');
}

function closeAlarmOverlay() {
  const overlay = document.getElementById('timer-alarm-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    setTimeout(() => { overlay.style.display = 'none'; }, 200);
    document.body.classList.remove('alarm-flashing');
  }
}


// ==========================================
// 6. AUDIO CONTROLLER & SYNTHESIZER
// ==========================================

let audioCtx = null;

function enableAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

// High-fidelity synth fallbacks for PWA offline operation
function playSynthesizedBeep(pitch, duration) {
  try {
    enableAudioContext();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
    
    // Smooth volume envelopes to avoid annoying pops
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (error) {
    console.warn("Audio synthesis blocked or unsupported:", error);
  }
}

function triggerAlarmSound() {
  if (!State.timer.soundOn) return;
  
  // Primary attempt: load local Physical File audio/alarm.wav
  const localAudio = new Audio('audio/alarm.wav');
  localAudio.play()
    .then(() => {
      console.log("Local audio file played successfully.");
    })
    .catch(err => {
      console.warn("Audio file playback blocked, playing synthesized digital beep fallback instead:", err);
      // Fallback: Web Audio API synth three beep alarm
      setTimeout(() => playSynthesizedBeep(880, 0.15), 0);
      setTimeout(() => playSynthesizedBeep(880, 0.15), 200);
      setTimeout(() => playSynthesizedBeep(880, 0.25), 400);
    });
}

function toggleSoundSettings() {
  State.timer.soundOn = !State.timer.soundOn;
  const btn = document.getElementById('btn-toggle-sound');
  if (btn) {
    btn.innerHTML = State.timer.soundOn 
      ? '<span class="material-symbols-outlined">volume_up</span>'
      : '<span class="material-symbols-outlined">volume_off</span>';
    btn.classList.toggle('bg-primary', State.timer.soundOn);
    btn.classList.toggle('text-white', State.timer.soundOn);
    btn.classList.toggle('bg-surface-container-high', !State.timer.soundOn);
    btn.classList.toggle('text-primary', !State.timer.soundOn);
  }
}

function toggleVibrateSettings() {
  State.timer.vibrateOn = !State.timer.vibrateOn;
  const btn = document.getElementById('btn-toggle-vibrate');
  if (btn) {
    btn.innerHTML = State.timer.vibrateOn 
      ? '<span class="material-symbols-outlined">vibration</span>'
      : '<span class="material-symbols-outlined">phonelink_erase</span>';
    btn.classList.toggle('bg-primary', State.timer.vibrateOn);
    btn.classList.toggle('text-white', State.timer.vibrateOn);
    btn.classList.toggle('bg-surface-container-high', !State.timer.vibrateOn);
    btn.classList.toggle('text-primary', !State.timer.vibrateOn);
  }
}


// ==========================================
// 7. INITIALIZER & PWA LOADER
// ==========================================

// ==========================================
// 7A. GAMIFICATION ENGINE
// ==========================================

const STATS_KEY = 'healthy_user_stats_v2';

function initUserStats() {
  const stored = localStorage.getItem(STATS_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      State.userStats = { ...State.userStats, ...parsed };
      if (parsed.todayActivity) {
        State.userStats.todayActivity = { ...State.userStats.todayActivity, ...parsed.todayActivity };
      }
    } catch(e) { console.warn('Stats parse error, resetting.', e); }
  }
  refreshTodayActivity();
  checkAndUpdateStreak();
  setTimeout(() => requestNotificationPermission(), 6000);
}

function saveUserStats() {
  localStorage.setItem(STATS_KEY, JSON.stringify(State.userStats));
}

function refreshTodayActivity() {
  const todayStr = new Date().toDateString();
  if (State.userStats.todayActivity.date !== todayStr) {
    State.userStats.todayActivity = {
      date: todayStr, exercises: [], smoothies: [], smoothiesCat: [],
      hiitSessions: 0, hiitSeconds: 0, challengesCompleted: []
    };
    saveUserStats();
  }
}

// --- Streak Engine ---
function checkAndUpdateStreak() {
  const today = new Date();
  const todayStr = today.toDateString();
  const lastActive = State.userStats.lastActiveDate;
  if (!lastActive) { State.userStats.lastActiveDate = todayStr; saveUserStats(); return; }
  if (lastActive === todayStr) return;
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  if (lastActive === yesterday.toDateString()) {
    State.userStats.streak++;
    State.userStats.maxStreak = Math.max(State.userStats.streak, State.userStats.maxStreak);
  } else {
    if (State.userStats.streakShieldAvailable) {
      State.userStats.streakShieldAvailable = false;
    } else {
      State.userStats.streak = 1;
    }
  }
  State.userStats.lastActiveDate = todayStr;
  addXP(25, 'Racha diaria');
  checkAndAwardBadges();
  saveUserStats();
}

// --- XP & Level System ---
function addXP(amount, reason) {
  const prevLevel = State.userStats.level;
  State.userStats.xp += amount;
  const newLevelData = [...XP_LEVELS].reverse().find(l => State.userStats.xp >= l.minXP);
  if (newLevelData) State.userStats.level = newLevelData.level;
  saveUserStats();
  if (State.userStats.level > prevLevel) {
    const ld = XP_LEVELS.find(l => l.level === State.userStats.level);
    setTimeout(() => showLevelUpOverlay(ld), 600);
  }
  if (State.currentTab === 'inicio') updateXPBar();
}

function getLevelProgress() {
  const cur = XP_LEVELS.find(l => l.level === State.userStats.level);
  const nxt = XP_LEVELS.find(l => l.level === State.userStats.level + 1);
  if (!nxt) return { pct: 100, neededXP: 0 };
  const range = nxt.minXP - cur.minXP;
  const earned = State.userStats.xp - cur.minXP;
  return { pct: Math.min(100, Math.round((earned / range) * 100)), neededXP: range - earned };
}

function getCurrentLevelData() {
  return XP_LEVELS.find(l => l.level === State.userStats.level) || XP_LEVELS[0];
}

// --- Activity Tracking ---
function getSmoothieCategory(smoothieId) {
  if (BATIDOS.proteicos.find(s => s.id === smoothieId)) return 'proteicos';
  return 'adelgazar';
}

function isExerciseDoneToday(exerciseId) {
  return State.userStats.todayActivity.exercises.includes(exerciseId);
}

function isSmoothieLoggedToday(smoothieId) {
  return State.userStats.todayActivity.smoothies.includes(smoothieId);
}

function markExerciseCompleteFromUI(exerciseId, muscleGroup) {
  if (isExerciseDoneToday(exerciseId)) {
    showToast('Ya completaste este ejercicio hoy ✓');
    return;
  }
  markExerciseComplete(exerciseId, muscleGroup);
  const btn = document.getElementById(`btn-complete-${exerciseId}`);
  if (btn) {
    btn.classList.add('bg-emerald-500', 'border-emerald-500', 'text-white');
    btn.classList.remove('bg-surface-container-low', 'text-on-surface-variant');
    btn.innerHTML = '<span class="material-symbols-outlined text-[22px]" style="font-variation-settings:\'FILL\' 1;">check_circle</span>';
  }
}

function markExerciseComplete(exerciseId, muscleGroup) {
  const today = State.userStats.todayActivity;
  if (today.exercises.includes(exerciseId)) return;
  today.exercises.push(exerciseId);
  State.userStats.totalExercises++;
  if (!State.userStats.muscleGroupsSet.includes(muscleGroup)) {
    State.userStats.muscleGroupsSet.push(muscleGroup);
  }
  addXP(15, 'Ejercicio completado');
  if (today.exercises.length >= 3) { addXP(50, 'Rutina completa'); triggerConfetti(); }
  checkChallengeProgress();
  checkAndAwardBadges();
  saveUserStats();
  if (State.currentTab === 'inicio') renderTodaySummary();
  showToast(`¡Ejercicio completado! +15 XP 💪`);
}

function markSmoothieLogged(smoothieId, category) {
  const today = State.userStats.todayActivity;
  if (today.smoothies.includes(smoothieId)) { showToast('Ya registraste este batido hoy 👍'); return; }
  today.smoothies.push(smoothieId);
  if (!today.smoothiesCat.includes(category)) today.smoothiesCat.push(category);
  State.userStats.totalSmoothies++;
  if (!State.userStats.smoothiesSet.includes(smoothieId)) State.userStats.smoothiesSet.push(smoothieId);
  addXP(10, 'Batido registrado');
  checkChallengeProgress();
  checkAndAwardBadges();
  saveUserStats();
  if (State.currentTab === 'inicio') renderTodaySummary();
  showToast(`¡Batido registrado! +10 XP 🥤`);
}

function logCurrentSmoothie() {
  if (!State.currentSmoothie) return;
  const cat = getSmoothieCategory(State.currentSmoothie.id);
  markSmoothieLogged(State.currentSmoothie.id, cat);
  const btn = document.getElementById('btn-log-smoothie');
  if (btn) {
    btn.disabled = true;
    btn.className = 'w-full mt-4 py-3.5 rounded-[16px] font-bold text-[14px] flex items-center justify-center gap-2 bg-emerald-500 text-white opacity-80 cursor-not-allowed transition-all';
    btn.innerHTML = '<span class="material-symbols-outlined text-[18px]" style="font-variation-settings:\'FILL\' 1;">check_circle</span> Registrado hoy';
  }
}

function markHIITCompleted(seconds) {
  if (seconds < 5) return;
  const today = State.userStats.todayActivity;
  today.hiitSessions++;
  today.hiitSeconds += seconds;
  State.userStats.totalHIITSessions++;
  State.userStats.totalHIITSeconds += seconds;
  addXP(20, 'Sesión HIIT completada');
  checkChallengeProgress();
  checkAndAwardBadges();
  saveUserStats();
  if (State.currentTab === 'inicio') renderTodaySummary();
}

// --- Badge System ---
function checkAndAwardBadges() {
  const s = State.userStats;
  const conditions = {
    'first_exercise':   s.totalExercises >= 1,
    'first_smoothie':   s.totalSmoothies >= 1,
    'first_hiit':       s.totalHIITSessions >= 1,
    'first_goal':       s.goalsSet >= 1,
    'first_challenge':  s.challengesCompleted >= 1,
    'streak_3':         s.maxStreak >= 3,
    'streak_7':         s.maxStreak >= 7,
    'streak_14':        s.maxStreak >= 14,
    'streak_30':        s.maxStreak >= 30,
    'exercises_10':     s.totalExercises >= 10,
    'exercises_50':     s.totalExercises >= 50,
    'exercises_100':    s.totalExercises >= 100,
    'all_muscles':      s.muscleGroupsSet.length >= 7,
    'smoothies_5':      s.totalSmoothies >= 5,
    'smoothies_20':     s.totalSmoothies >= 20,
    'smoothie_variety': s.smoothiesSet.length >= 8,
    'hiit_5':           s.totalHIITSessions >= 5,
    'hiit_20':          s.totalHIITSessions >= 20,
    'challenges_10':    s.challengesCompleted >= 10,
    'challenges_30':    s.challengesCompleted >= 30,
  };
  BADGES.forEach(badge => {
    if (!s.unlockedBadges.includes(badge.id) && conditions[badge.id]) {
      unlockBadge(badge);
    }
  });
}

function unlockBadge(badge) {
  State.userStats.unlockedBadges.push(badge.id);
  if (badge.xpReward > 0) addXP(badge.xpReward, `Badge: ${badge.name}`);
  saveUserStats();
  setTimeout(() => showBadgeUnlockOverlay(badge), 350);
}

// --- Daily Challenges ---
function getTodayChallenges() {
  const seed = getDaySeed(new Date().toDateString()) + 500;
  return shuffleArray(DAILY_CHALLENGES_POOL, seed).slice(0, 3);
}

function checkChallengeProgress() {
  const today = State.userStats.todayActivity;
  const challenges = getTodayChallenges();
  let newlyCompleted = 0;

  challenges.forEach(ch => {
    if (today.challengesCompleted.includes(ch.id)) return;
    let met = false;
    switch (ch.type) {
      case 'exercise_group':
        met = today.exercises.some(exId =>
          Object.entries(EJERCICIOS).some(([group, exs]) =>
            group === ch.value && exs.some(e => e.id === exId)
          )
        );
        break;
      case 'total_exercises': met = today.exercises.length >= ch.value; break;
      case 'smoothie_cat':    met = today.smoothiesCat.includes(ch.value); break;
      case 'total_smoothies': met = today.smoothies.length >= ch.value; break;
      case 'hiit_seconds':    met = today.hiitSeconds >= ch.value; break;
      case 'hiit_sessions':   met = today.hiitSessions >= ch.value; break;
      case 'combo':           met = today.exercises.length >= 1 && today.smoothies.length >= 1; break;
    }
    if (met) {
      today.challengesCompleted.push(ch.id);
      State.userStats.challengesCompleted++;
      newlyCompleted++;
      addXP(ch.xp, `Reto: ${ch.text}`);
    }
  });

  if (newlyCompleted > 0) {
    checkAndAwardBadges();
    saveUserStats();
    if (State.currentTab === 'inicio') renderDailyChallenges();
    const doneCount = challenges.filter(ch => today.challengesCompleted.includes(ch.id)).length;
    if (doneCount === 3) {
      setTimeout(() => { addXP(75, 'Todos los retos del día'); triggerConfetti(); }, 500);
    }
  }
}

// --- Gamification Rendering ---
function renderStreakWidget() {
  const el = document.getElementById('streak-widget');
  if (!el) return;
  const s = State.userStats;
  el.innerHTML = `
    <div class="flex items-center gap-3">
      <div class="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center">
        <span class="material-symbols-outlined text-[28px] text-orange-500 streak-flame" style="font-variation-settings:'FILL' 1;">local_fire_department</span>
      </div>
      <div>
        <div class="flex items-baseline gap-1">
          <span class="text-[30px] font-black text-primary leading-none">${s.streak}</span>
          <span class="text-[12px] font-bold text-on-surface-variant ml-1">${s.streak === 1 ? 'día' : 'días'}</span>
        </div>
        <span class="text-[10px] font-bold uppercase tracking-[0.1em] text-on-surface-variant">Racha activa</span>
      </div>
    </div>
    <div class="flex flex-col items-end gap-1.5">
      ${s.streakShieldAvailable ? '<div class="flex items-center gap-1 px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100"><span class="material-symbols-outlined text-blue-500 text-[14px]" style="font-variation-settings:\'FILL\' 1;">shield</span><span class="text-[10px] font-bold text-blue-700">Escudo</span></div>' : ''}
      <div class="text-right"><span class="text-[10px] font-bold text-on-surface-variant block">Récord</span><span class="text-[16px] font-black text-primary">${s.maxStreak}d</span></div>
    </div>`;
}

function updateXPBar() {
  const el = document.getElementById('xp-bar-container');
  if (!el) return;
  const progress = getLevelProgress();
  const levelData = getCurrentLevelData();
  const nextLevel = XP_LEVELS.find(l => l.level === State.userStats.level + 1);
  el.innerHTML = `
    <div class="flex justify-between items-center mb-2">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-0.5 bg-primary text-white text-[11px] font-black rounded-full">Lv ${State.userStats.level}</span>
        <span class="text-[13px] font-bold text-primary">${levelData.name}</span>
      </div>
      <span class="text-[11px] font-bold text-on-surface-variant">${State.userStats.xp} XP</span>
    </div>
    <div class="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
      <div class="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full xp-bar-fill" style="width:${progress.pct}%"></div>
    </div>
    ${nextLevel ? `<div class="text-right mt-1"><span class="text-[10px] font-medium text-on-surface-variant">${progress.neededXP} XP para Lv ${nextLevel.level}</span></div>` : '<div class="text-right mt-1"><span class="text-[10px] font-bold text-primary">¡Nivel máximo! 🏆</span></div>'}`;
}

function renderDailyChallenges() {
  const listEl = document.getElementById('daily-challenges-list');
  if (!listEl) return;
  const challenges = getTodayChallenges();
  const done = State.userStats.todayActivity.challengesCompleted;
  const completedCount = challenges.filter(ch => done.includes(ch.id)).length;

  listEl.innerHTML = challenges.map(ch => {
    const isDone = done.includes(ch.id);
    return `
      <div class="flex items-center gap-3 p-3.5 rounded-[16px] border transition-all ${isDone ? 'bg-emerald-50 border-emerald-200/60' : 'bg-surface-container-lowest border-outline-variant/30'}">
        <div class="w-9 h-9 rounded-[12px] flex items-center justify-center flex-shrink-0 ${isDone ? 'bg-emerald-500' : 'bg-surface-container-high'}">
          ${isDone ? '<span class="material-symbols-outlined text-white text-[18px]" style="font-variation-settings:\'FILL\' 1;">check_circle</span>' : `<span class="material-symbols-outlined text-on-surface-variant text-[18px]">${ch.icon}</span>`}
        </div>
        <span class="flex-1 text-[13px] font-semibold leading-snug ${isDone ? 'text-emerald-800 line-through opacity-70' : 'text-primary'}">${ch.text}</span>
        <span class="text-[12px] font-bold ${isDone ? 'text-emerald-600' : 'text-on-surface-variant'} whitespace-nowrap">+${ch.xp} XP</span>
      </div>`;
  }).join('');

  const footerEl = document.getElementById('daily-challenges-footer');
  if (footerEl) {
    const totalXP = challenges.reduce((s, ch) => s + ch.xp, 0) + 75;
    footerEl.innerHTML = `
      <div class="flex justify-between items-center mt-2 px-1">
        <span class="text-[11px] font-bold text-on-surface-variant">${completedCount}/3 completados</span>
        <span class="text-[11px] font-bold text-primary">+${totalXP} XP disponibles</span>
      </div>
      <div class="flex gap-1.5 mt-2">
        ${[0,1,2].map(i => `<div class="h-1.5 flex-1 rounded-full transition-all duration-500 ${i < completedCount ? 'bg-emerald-500' : 'bg-surface-container-high'}"></div>`).join('')}
      </div>`;
  }
}

function renderTodaySummary() {
  const el = document.getElementById('today-summary');
  if (!el) return;
  const today = State.userStats.todayActivity;
  const stats = [
    { icon: 'fitness_center', label: 'Ejercicios', value: today.exercises.length, cap: 3,    color: 'emerald' },
    { icon: 'local_drink',    label: 'Batidos',    value: today.smoothies.length,  cap: null, color: 'orange'  },
    { icon: 'timer',          label: 'Min HIIT',   value: Math.floor(today.hiitSeconds/60), cap: null, color: 'blue' }
  ];
  el.innerHTML = stats.map(s => `
    <div class="flex-1 bg-surface-container-lowest rounded-[16px] border border-outline-variant/30 p-3 text-center">
      <div class="w-8 h-8 rounded-xl bg-${s.color}-100 flex items-center justify-center mx-auto mb-1.5">
        <span class="material-symbols-outlined text-${s.color}-600 text-[18px]" style="font-variation-settings:'FILL' 1;">${s.icon}</span>
      </div>
      <div class="text-[20px] font-black text-primary leading-none">${s.value}${s.cap ? `<span class="text-[12px] font-bold text-on-surface-variant">/${s.cap}</span>` : ''}</div>
      <div class="text-[10px] font-bold text-on-surface-variant mt-0.5 uppercase tracking-[0.05em]">${s.label}</div>
    </div>`).join('');
}

// --- Logros & Progreso Tabs ---
function switchObjetivosTab(tab) {
  State.activeObjetivosTab = tab;
  document.querySelectorAll('#objetivos-tab-bar button').forEach(btn => {
    btn.classList.remove('active-obj-tab', 'text-primary', 'border-primary');
    btn.classList.add('text-on-surface-variant', 'border-transparent');
  });
  const activeBtn = document.getElementById(`obj-tab-${tab}`);
  if (activeBtn) {
    activeBtn.classList.add('active-obj-tab', 'text-primary', 'border-primary');
    activeBtn.classList.remove('text-on-surface-variant', 'border-transparent');
  }
  document.querySelectorAll('.objetivos-panel').forEach(p => p.classList.add('hidden'));
  const panel = document.getElementById(`panel-${tab}`);
  if (panel) panel.classList.remove('hidden');
  if (tab === 'logros')  renderLogros();
  if (tab === 'progreso') renderProgreso();
}

function renderLogros() {
  const el = document.getElementById('logros-grid');
  if (!el) return;
  const unlocked = State.userStats.unlockedBadges;
  const cats = {
    actividad: 'Actividad',
    nutricion: 'Nutrición',
    racha:     'Rachas',
    timer:     'HIIT Timer',
    retos:     'Retos',
    objetivos: 'Objetivos',
  };
  let html = `
    <div class="grid grid-cols-3 gap-3 mb-6">
      <div class="bg-primary text-white rounded-[18px] p-3.5 text-center">
        <div class="text-[28px] font-black leading-none">${unlocked.length}</div>
        <div class="text-[10px] font-bold opacity-80 mt-1 uppercase tracking-wide">Logros</div>
      </div>
      <div class="bg-surface-container-lowest border border-outline-variant/30 rounded-[18px] p-3.5 text-center">
        <div class="text-[28px] font-black text-primary leading-none">${State.userStats.xp}</div>
        <div class="text-[10px] font-bold text-on-surface-variant mt-1 uppercase tracking-wide">XP Total</div>
      </div>
      <div class="bg-orange-50 border border-orange-100 rounded-[18px] p-3.5 text-center">
        <div class="text-[28px] font-black text-orange-600 leading-none">${State.userStats.maxStreak}</div>
        <div class="text-[10px] font-bold text-orange-700 mt-1 uppercase tracking-wide">Días récord</div>
      </div>
    </div>`;

  Object.entries(cats).forEach(([catKey, catLabel]) => {
    const catBadges = BADGES.filter(b => b.cat === catKey);
    if (!catBadges.length) return;
    html += `<div class="mb-6"><h3 class="text-[11px] font-extrabold text-on-surface-variant uppercase tracking-[0.15em] mb-3">${catLabel}</h3><div class="grid grid-cols-3 gap-3">`;
    catBadges.forEach(badge => {
      const isUnlocked = unlocked.includes(badge.id);
      html += `
        <div class="flex flex-col items-center text-center p-3 rounded-[18px] border transition-all ${isUnlocked ? 'bg-primary/5 border-primary/20' : 'bg-surface-container-lowest border-outline-variant/20'}">
          <div class="w-11 h-11 rounded-2xl flex items-center justify-center mb-2 ${isUnlocked ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface-variant/30'}">
            <span class="material-symbols-outlined text-[22px]" style="font-variation-settings:'FILL' 1;">${badge.icon}</span>
          </div>
          <span class="text-[11px] font-bold leading-tight ${isUnlocked ? 'text-primary' : 'text-on-surface-variant/40'}">${badge.name}</span>
          ${isUnlocked ? `<span class="text-[10px] font-bold text-emerald-600 mt-0.5">+${badge.xpReward} XP</span>` : `<span class="text-[9px] text-on-surface-variant/30 mt-1 leading-tight">${badge.desc}</span>`}
        </div>`;
    });
    html += '</div></div>';
  });
  el.innerHTML = html;
}

function renderProgreso() {
  const el = document.getElementById('progreso-container');
  if (!el) return;
  const s = State.userStats;
  const progress = getLevelProgress();
  const levelData = getCurrentLevelData();
  const nextLevel = XP_LEVELS.find(l => l.level === s.level + 1);

  el.innerHTML = `
    <div class="bg-surface-container-lowest border border-outline-variant/30 rounded-[22px] p-5 mb-5">
      <h3 class="text-[11px] font-extrabold text-on-surface-variant uppercase tracking-[0.15em] mb-4">Nivel y XP</h3>
      <div class="flex justify-between items-center mb-2">
        <span class="px-3 py-1 bg-primary text-white text-[12px] font-black rounded-full">Lv ${s.level} — ${levelData.name}</span>
        <span class="text-[13px] font-bold text-on-surface-variant">${s.xp} XP</span>
      </div>
      <div class="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full transition-all duration-700" style="width:${progress.pct}%"></div>
      </div>
      ${nextLevel ? `<div class="text-right mt-2"><span class="text-[11px] text-on-surface-variant">${progress.neededXP} XP para Nivel ${nextLevel.level}</span></div>` : ''}
    </div>
    <div class="mb-5">
      <h3 class="text-[11px] font-extrabold text-on-surface-variant uppercase tracking-[0.15em] mb-3">Estadísticas Totales</h3>
      <div class="grid grid-cols-2 gap-3">
        ${[
          { icon: 'fitness_center',        label: 'Ejercicios',        value: s.totalExercises,        color: 'emerald' },
          { icon: 'local_drink',           label: 'Batidos',           value: s.totalSmoothies,        color: 'orange'  },
          { icon: 'timer',                 label: 'Sesiones HIIT',     value: s.totalHIITSessions,     color: 'blue'    },
          { icon: 'local_fire_department', label: 'Racha máxima',      value: s.maxStreak + ' días',   color: 'red'     },
          { icon: 'flag',                  label: 'Retos completados', value: s.challengesCompleted,   color: 'purple'  },
          { icon: 'emoji_events',          label: 'Logros obtenidos',  value: s.unlockedBadges.length, color: 'amber'   },
        ].map(stat => `
          <div class="bg-surface-container-lowest border border-outline-variant/30 rounded-[18px] p-4 flex items-center gap-3">
            <div class="w-9 h-9 rounded-[12px] bg-${stat.color}-100 flex items-center justify-center flex-shrink-0">
              <span class="material-symbols-outlined text-${stat.color}-600 text-[18px]" style="font-variation-settings:'FILL' 1;">${stat.icon}</span>
            </div>
            <div>
              <div class="text-[20px] font-black text-primary leading-tight">${stat.value}</div>
              <div class="text-[10px] font-bold text-on-surface-variant leading-tight">${stat.label}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>
    <div class="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-[22px] p-5">
      <div class="flex justify-between items-center">
        <div>
          <span class="text-[11px] font-bold opacity-80 uppercase tracking-widest">Racha actual</span>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-[52px] font-black leading-none">${s.streak}</span>
            <span class="text-[18px] font-bold opacity-80">${s.streak === 1 ? 'día' : 'días'}</span>
          </div>
        </div>
        <span class="material-symbols-outlined text-[72px] opacity-20" style="font-variation-settings:'FILL' 1;">local_fire_department</span>
      </div>
      <div class="pt-3 mt-3 border-t border-white/20 flex justify-between items-center">
        <span class="text-[12px] font-bold opacity-80">Récord: ${s.maxStreak} días</span>
        ${s.streakShieldAvailable ? '<span class="text-[12px] font-bold">🛡️ Escudo disponible</span>' : ''}
      </div>
    </div>`;
}

// --- Celebration Effects ---
function triggerConfetti() {
  const el = document.getElementById('confetti-container');
  if (!el) return;
  el.innerHTML = '';
  const colors = ['#031636','#10B981','#F97316','#60A5FA','#A78BFA','#FCD34D'];
  for (let i = 0; i < 50; i++) {
    const dot = document.createElement('div');
    dot.className = 'confetti-dot';
    dot.style.cssText = `left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};animation-delay:${Math.random()*0.4}s;animation-duration:${0.9+Math.random()*0.7}s;width:${4+Math.random()*5}px;height:${4+Math.random()*5}px;border-radius:${Math.random()>0.5?'50%':'2px'};`;
    el.appendChild(dot);
  }
  setTimeout(() => { el.innerHTML = ''; }, 2400);
}

function showLevelUpOverlay(levelData) {
  const overlay = document.getElementById('levelup-overlay');
  if (!overlay || !levelData) return;
  document.getElementById('levelup-number').textContent = `NIVEL ${levelData.level}`;
  document.getElementById('levelup-name').textContent = levelData.name;
  overlay.style.display = 'flex';
  overlay.classList.add('active');
  enableAudioContext();
  if (State.timer.soundOn) {
    playSynthesizedBeep(523.25, 0.1);
    setTimeout(() => playSynthesizedBeep(659.25, 0.1), 130);
    setTimeout(() => playSynthesizedBeep(783.99, 0.28), 260);
  }
  if (navigator.vibrate) navigator.vibrate([100,50,100,50,200]);
  triggerConfetti();
}

function hideLevelUpOverlay() {
  const overlay = document.getElementById('levelup-overlay');
  if (overlay) { overlay.classList.remove('active'); setTimeout(() => { overlay.style.display = 'none'; }, 300); }
}

function showBadgeUnlockOverlay(badge) {
  const overlay = document.getElementById('badge-unlock-overlay');
  if (!overlay) return;
  document.getElementById('badge-unlock-icon').textContent = badge.icon;
  document.getElementById('badge-unlock-name').textContent = badge.name;
  document.getElementById('badge-unlock-desc').textContent = badge.desc;
  document.getElementById('badge-unlock-xp').textContent = `+${badge.xpReward} XP`;
  overlay.style.display = 'flex';
  overlay.classList.add('active');
  enableAudioContext();
  if (State.timer.soundOn) { playSynthesizedBeep(440,0.08); setTimeout(()=>playSynthesizedBeep(554,0.15),110); }
  if (navigator.vibrate) navigator.vibrate([50,30,100]);
  setTimeout(() => hideBadgeUnlockOverlay(), 3800);
}

function hideBadgeUnlockOverlay() {
  const overlay = document.getElementById('badge-unlock-overlay');
  if (overlay) { overlay.classList.remove('active'); setTimeout(() => { overlay.style.display = 'none'; }, 300); }
}

function showToast(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'fixed bottom-28 left-1/2 z-50 px-5 py-3 bg-primary text-white rounded-full text-[13px] font-bold shadow-xl opacity-0 pointer-events-none transition-all duration-300 whitespace-nowrap';
    toast.style.transform = 'translateX(-50%) translateY(8px)';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(-50%) translateY(8px)'; }, 2600);
}

// --- Notification System ---
function requestNotificationPermission() {
  if (!('Notification' in window) || Notification.permission !== 'default') return;
  const modal = document.getElementById('notification-permission-modal');
  if (modal) { modal.style.display = 'flex'; modal.classList.add('active'); }
}

function grantNotificationPermission() {
  Notification.requestPermission().then(permission => {
    closeNotificationModal();
    if (permission === 'granted') {
      new Notification('¡Bienvenido a Healthy! 🏋️', {
        body: 'Notificaciones activadas. ¡Te ayudaremos a mantener tu racha!',
        icon: 'icons/icon.svg'
      });
    }
  });
}

function closeNotificationModal() {
  const modal = document.getElementById('notification-permission-modal');
  if (modal) { modal.classList.remove('active'); setTimeout(() => { modal.style.display = 'none'; }, 250); }
}

// ==========================================
// 7B. MAIN INITIALIZER
// ==========================================

window.addEventListener('DOMContentLoaded', () => {
  // 1. Load gamification state
  initUserStats();

  // 2. Setup daily static content and restore states
  initDailyContent();

  // 3. Load and draw Startup Inicio Screen
  navigateTo('inicio');

  // 4. Register Service Worker for PWA Offline Mode
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js')
      .then(reg => console.log('Service Worker registered successfully!', reg.scope))
      .catch(err => console.error('Service Worker registration failed:', err));
  }
});
