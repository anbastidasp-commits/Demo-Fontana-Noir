/* ------------------------------------------------------------------ */
/*  FONTANA — edición "Noir"                                           */
/*  Demo alternativa: dirección de arte seria/moderna (ref. Brass)     */
/*  con animaciones y tipografía editorial (ref. La Brisa).            */
/*  Todo el copy y los datos se editan aquí.                           */
/* ------------------------------------------------------------------ */

export const brand = {
  name: "Fontana",
  full: "Fontana Lounge Bar & Grill",
  tagline: "Lounge Bar & Grill",
  city: "Huancayo, Perú",
};

export const contact = {
  phoneLabel: "(+51) 944 449 960",
  phoneTel: "tel:+51944449960",
  email: "loungebar@fontana.pe",
  address: "Jr. Circuito Los Héroes 526",
  district: "Piopata, El Tambo",
  city: "Huancayo · Perú",
  whatsapp: "51944449960",
  instagram: "https://www.instagram.com/fontanaloungebar",
  facebook: "https://www.facebook.com/fontanaloungebar",
  maps: "https://www.google.com/maps/search/?api=1&query=Fontana+Lounge+Bar+Grill+Circuito+Los+Heroes+El+Tambo+Huancayo",
};

export function waUrl(msg = "¡Hola Fontana! Quisiera reservar una mesa.") {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export const nav = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Carta", href: "#carta" },
  { label: "Noches", href: "#noches" },
  { label: "Eventos", href: "#eventos" },
  { label: "Horarios", href: "#horarios" },
  { label: "Contacto", href: "#contacto" },
];

/* Imagen que acompaña cada link en el menú a pantalla completa */
export const navImages: Record<string, string> = {
  "#nosotros": "/img/steak-fire.jpg",
  "#carta": "/img/grill-3.jpg",
  "#noches": "/img/cocktail-dark.jpg",
  "#eventos": "/img/interior-1.jpg",
  "#horarios": "/img/ambiance-3.jpg",
  "#contacto": "/img/bar-bw.jpg",
};

/* --------------------------------- HERO --------------------------- */
export const hero = {
  slides: [
    { kind: "video" as const, src: "/videos/hero.mp4", poster: "/img/steak-1.jpg" },
    { kind: "image" as const, src: "/img/cocktail-dark.jpg" },
    { kind: "image" as const, src: "/img/steak-fire.jpg" },
    { kind: "image" as const, src: "/img/ambiance-3.jpg" },
  ],
  intro: "Parrilla, coctelería de autor y música en vivo en el corazón de El Tambo.",
};

/* ----------------------------- MANIFIESTO ------------------------- */
export const manifesto = {
  lines: ["Del carbón a la llama:", "hecho con precisión,", "servido con carácter"],
  body: "Fontana celebra la tradición de cocinar con fuego: el elemento que transforma cada corte en algo intenso y sofisticado. Cada plato nace de una brasa y se eleva con producto de primera, técnica y una coctelería pensada para acompañarlo.",
  cta: "Reservar mesa",
};

/* ------------------------------- NOSOTROS ------------------------- */
export const about = {
  note: "Un rincón de El Tambo donde el fuego, la coctelería y la música se encuentran, y cada noche se siente como una celebración.",
  title: "Bienvenidos",
  body: "Maderas cálidas, luz ambarina y una barra que es un escenario. Fontana es un lounge pensado para quedarse: para una cita, una reunión o una noche larga entre amigos.",
  stats: [
    { value: "4.4", label: "en Google" },
    { value: "198+", label: "reseñas" },
    { value: "Nº 29", label: "de 573 bares" },
  ],
};

/* --------------------------------- CARTA -------------------------- */
export type Dish = { name: string; price: string; desc: string; image: string };
export type Category = { id: string; label: string; dishes: Dish[]; more: { name: string; price: string }[] };

export const carta: { title: string; categories: Category[]; legal: string } = {
  title: "Explora nuestra carta",
  legal: "Precios en soles. Incluyen impuestos de ley y servicio.",
  categories: [
    {
      id: "parrilla",
      label: "Parrilla",
      dishes: [
        { name: "Lomo Fino Saltado", price: "S/ 49", desc: "Lomo al pisco salteado al wok, cebolla, tomate y papas crocantes.", image: "/img/steak-1.jpg" },
        { name: "Full Parrilla Mixta", price: "S/ 95", desc: "Lomo fino, pechuga y chorizo parrillero. Para compartir.", image: "/img/grill-3.jpg" },
        { name: "400 gr. de Lomo Fino", price: "S/ 84", desc: "Corte a la parrilla con papas y ensalada parrillera.", image: "/img/steak-fire.jpg" },
        { name: "Brocheta de Pollo", price: "S/ 35", desc: "Pollo, pimentón y zucchini a la brasa con papas nativas.", image: "/img/grill-2.jpg" },
        { name: "Arroz Chifero Amazónico", price: "S/ 38", desc: "Cecina, chorizo selvático, plátano y salsa de cocona.", image: "/img/rice-1.jpg" },
        { name: "Tallarín Saltado de Lomo", price: "S/ 44", desc: "Spaghetti al wok con lomo fino y salsa criolla.", image: "/img/pasta-1.jpg" },
      ],
      more: [
        { name: "250 gr. de Lomo Fino", price: "S/ 64" },
        { name: "Pechuga de Pollo a la Parrilla", price: "S/ 38" },
        { name: "Tacu Tacu a lo Pobre", price: "S/ 49" },
      ],
    },
    {
      id: "piqueos",
      label: "Pizzas & Piqueos",
      dishes: [
        { name: "Pizza Full Meat", price: "S/ 64", desc: "Cerdo de caja china, res y pollo, BBQ y albahaca.", image: "/img/pizza-1.jpg" },
        { name: "Fontana Burguer", price: "S/ 30", desc: "Doble carne, cheddar, tocino ahumado y papas.", image: "/img/burger-1.jpg" },
        { name: "Alitas a la BBQ", price: "S/ 35", desc: "8 piezas en salsa BBQ con papas fritas.", image: "/img/wings-1.jpg" },
        { name: "Pizza Hawaiana", price: "S/ 48", desc: "Piña, durazno, jamón, orégano y albahaca.", image: "/img/pizza-3.jpg" },
        { name: "Hamburguesa Clásica", price: "S/ 25", desc: "Doble hamburguesa de 100 g, lechuga, tomate, pepino y papas.", image: "/img/grill-burgers.jpg" },
        { name: "Carlotta de Café y Limón", price: "S/ 22", desc: "Suave y adictiva, con un sutil sabor a café y limón. La favorita.", image: "/img/dessert-1.jpg" },
      ],
      more: [
        { name: "Pizza Amazónica", price: "S/ 56" },
        { name: "Tequeños de Jamón y Queso", price: "S/ 35" },
        { name: "Fontana Full Piqueos", price: "S/ 120" },
      ],
    },
    {
      id: "cocteles",
      label: "Coctelería de autor",
      dishes: [
        { name: "Fontana Cocktail", price: "S/ 60", desc: "Vodka, Malibú, fresa, piña y ginger ale. Nuestro insignia.", image: "/img/cocktail-1.jpg" },
        { name: "Toque Divino", price: "S/ 36", desc: "Flor de Caña 12, vermouth dry, óleo de cítricos y tónica.", image: "/img/cocktail-2.jpg" },
        { name: "Isla Calavera", price: "S/ 40", desc: "Blend de rones, Jack Daniel's N7, cítricos y café.", image: "/img/cocktail-3.jpg" },
        { name: "Ron Gato", price: "S/ 35", desc: "Flor de Caña 12 años, Aperol, hidromiel, piña y limón.", image: "/img/cocktail-4.jpg" },
        { name: "Huevo de Dragón", price: "S/ 38", desc: "Naranja, pulpa de mango, crema de coco real y pitahaya.", image: "/img/cocktail-5.jpg" },
        { name: "Midnight Powder", price: "S/ 32", desc: "Tequila Jimador, vodka Sky, Kahlúa y crema de whisky.", image: "/img/cocktail-dark.jpg" },
      ],
      more: [
        { name: "Pisco Sour (Barsol)", price: "S/ 30" },
        { name: "Negroni de Frutos Rojos", price: "S/ 35" },
        { name: "Tacama Tinto Semiseco · copa", price: "S/ 15" },
      ],
    },
  ],
};

/* --------------------------------- NOCHES ------------------------- */
export const nights = {
  eyebrow: "Noches en Fontana",
  title: "Fuego, música y coctelería",
  items: [
    { src: "/img/cocktail-2.jpg", caption: "Toque Divino, de autor" },
    { src: "/img/embers.jpg", caption: "La brasa, siempre lista" },
    { src: "/img/ambiance-5.jpg", caption: "Nuestro chef en acción :)" },
    { src: "/img/bar-bottles.jpg", caption: "La barra, de noche" },
    { src: "/img/grill-wood.jpg", caption: "Leña, humo y paciencia" },
    { src: "/img/cocktail-3.jpg", caption: "Isla Calavera" },
    { src: "/img/interior-1.jpg", caption: "Mesa para dos, por favor" },
    { src: "/img/grill-dark.jpg", caption: "Cortes en su punto" },
  ],
};

/* -------------------------------- EVENTOS ------------------------- */
export const events = {
  title: "Eventos privados",
  body: "En Fontana cada detalle importa. Ponemos a tu disposición espacios exclusivos para reuniones ejecutivas, cumpleaños, aniversarios o noches entre amigos. Coctelería de autor, parrilla y música en vivo: una atención dedicada para que tu evento sea único.",
  cta: "Reservar evento",
  quote: "Momentos memorables, en un espacio diseñado para ser único.",
};

/* ------------------------------- SERVICIOS ------------------------ */
export const services = [
  { title: "Reserva tu mesa", body: "Almuerzo con calma o una cena que se alarga: asegura tu lugar.", cta: "Reservar", href: "#reserva" },
  { title: "Celebraciones", body: "Cumpleaños, aniversarios y reuniones con menú y barra a tu medida.", cta: "Cotizar evento", href: "wa:evento" },
  { title: "Escríbenos", body: "¿Dudas, grupos grandes o algo especial? Te respondemos por WhatsApp.", cta: "WhatsApp", href: "wa:hola" },
];

/* -------------------------------- HORARIOS ------------------------ */
/* day: 0=domingo … 6=sábado ; open/close en horas (close > 24 = madrugada) */
export const hours = {
  title: "Una noche te espera",
  groups: [
    { label: "Lunes – Jueves", open: "12:00", close: "24:00", days: [1, 2, 3, 4], o: 12, c: 24 },
    { label: "Viernes – Sábado", open: "12:00", close: "02:00", days: [5, 6], o: 12, c: 26 },
    { label: "Domingo", open: "12:00", close: "20:00", days: [0], o: 12, c: 20 },
  ],
};

/* -------------------------------- RESERVA ------------------------- */
export const reservation = {
  title: "Una mesa te espera",
  body: "Déjate llevar por el humo, el sabor y la música. Cuéntanos los detalles y confirmamos tu reserva por WhatsApp.",
  guests: ["2 personas", "3 – 4 personas", "5 – 8 personas", "Más de 8"],
  occasions: ["Cena", "Almuerzo", "Cita", "Cumpleaños", "Reunión corporativa", "Otro"],
};

export const strip = ["/img/grill-1.jpg", "/img/coals.jpg", "/img/steak-fire.jpg", "/img/cocktail-1.jpg", "/img/embers-2.jpg", "/img/bar-bw.jpg", "/img/cocktail-5.jpg"];

export const footer = {
  farewell: "Hasta pronto, en Fontana",
  image: "/img/room-dark.jpg",
};
