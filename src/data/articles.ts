export type Article = { slug: string; category: string; title: string; excerpt: string; image: string; alt: string; reading: string; date: string; sections: { heading: string; paragraphs: string[] }[] };

export const articles: Article[] = [
  { slug: "capas-de-luz", category: "Guías", title: "La luz se construye en capas", excerpt: "Una guía sencilla para combinar luz general, puntual y de ambiente sin perder calidez.", image: "/images/_DER3649.jpg.jpeg", alt: "Luminarias de mesa encendidas con luz cálida", reading: "4 min de lectura", date: "15 octubre 2026", sections: [
    { heading: "Empieza por la luz que acompaña", paragraphs: ["La iluminación general permite recorrer un espacio con comodidad. Conviene que sea uniforme, pero no plana: una pantalla textil o de fibras puede suavizarla y darle presencia a la estancia.", "Observa la luz natural durante el día antes de decidir dónde colocar cada luminaria. Así descubrirás qué rincones necesitan apoyo al caer la tarde."] },
    { heading: "Añade luz donde sucede algo", paragraphs: ["Una lámpara de mesa junto a un sillón, una colgante sobre el comedor o un aplique cerca del espejo cumplen funciones concretas. Ubicarlas por actividad ayuda a iluminar mejor sin saturar la habitación."] },
    { heading: "Deja espacio para la atmósfera", paragraphs: ["La última capa aporta carácter. Una bombilla de filamento o una trama que proyecta sombras puede transformar la percepción del espacio. Prueba distintas alturas y evita que una fuente deslumbre a la altura de los ojos."] },
  ]},
  { slug: "materiales-que-filtran-la-luz", category: "Materiales", title: "Materiales que dejan hablar a la luz", excerpt: "Fibras, metal y textiles: cómo cambia la atmósfera según la pantalla que eliges.", image: "/images/_DER3651.jpg.jpeg", alt: "Detalle de pantallas tejidas en fibras naturales", reading: "3 min de lectura", date: "8 octubre 2026", sections: [
    { heading: "Fibras naturales", paragraphs: ["Las tramas abiertas dejan pasar destellos y dibujan sombras sobre paredes y mesas. Su textura aporta una sensación cercana y orgánica, especialmente en comedores y salas."] },
    { heading: "Metal y vidrio", paragraphs: ["El metal dirige la luz con precisión y marca la silueta de la pieza. El vidrio, según su acabado, puede mostrar la fuente de luz o difuminarla. Juntos equilibran estructura y ligereza."] },
    { heading: "Textiles", paragraphs: ["Una pantalla textil distribuye la luz con suavidad. Es una buena elección para lugares de descanso, donde el brillo directo puede resultar incómodo."] },
  ]},
  { slug: "elegir-luminaria-comedor", category: "Espacios", title: "Una luminaria para reunirnos", excerpt: "Proporción, altura y temperatura de luz para acompañar la mesa del comedor.", image: "/images/_DER3609.jpg.jpeg", alt: "Conjunto de luminarias decorativas encendidas", reading: "5 min de lectura", date: "1 octubre 2026", sections: [
    { heading: "La mesa como punto de partida", paragraphs: ["Mide la mesa y piensa en cómo se usa. Una luminaria centrada puede crear intimidad en mesas pequeñas; varias piezas alineadas dan ritmo a una superficie larga."] },
    { heading: "Altura con intención", paragraphs: ["La pantalla debe iluminar la mesa sin bloquear las miradas. Antes de fijarla, prueba su altura con quienes se sientan habitualmente alrededor."] },
    { heading: "Calidez que invita a quedarse", paragraphs: ["Una luz cálida favorece las conversaciones y hace más acogedora la comida. Si el comedor tiene varios usos, considera una fuente regulable y una luz de apoyo cercana."] },
  ]},
];
