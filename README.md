# Fontana — edición Noir (demo)

Segunda propuesta de landing para **Fontana Lounge Bar & Grill** (Huancayo), independiente de `fontana-lounge`.

- **Dirección de arte:** basada en brass.pe — negro carbón, blanco hueso, gris malva, titulares en versalitas,
  botones rectangulares, hero tipo slideshow con logo centrado, grilla escalonada de carta, eventos privados, contacto.
- **De La Brisa (Framer):** tipografía (Imbue + Geist + La Belle Aurore), menú a pantalla completa, divisor con rombo,
  plato que gira en círculo, texto manuscrito que se escribe, carrusel inclinado con leyendas, ticket de carta,
  tarjeta "Horario & ubicación", horas que se encienden.
- **Marca:** logo real del cliente (narguile dorado) recortado a PNG transparente.

## Uso
```
npm run dev     # http://localhost:3009
npm run build
```
Todo el texto, precios, horarios y rutas de imagen: `src/lib/content.ts`.
Reserva = formulario que arma el mensaje y abre WhatsApp (sin backend).

## Pendiente antes de publicar
- Reemplazar fotos de demo por fotografía propia (ver `public/img/CREDITS.md`).
- Platos y precios tomados de la carta real (ver fontana-lounge); fotos de cada plato son referenciales.
