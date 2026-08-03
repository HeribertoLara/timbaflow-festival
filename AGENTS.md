# 🌊 AGENTS.md — Directiva de Diseño Timba Flow

## Misión

Timba Flow es un festival de salsa cubana en playa, día de fiesta y alegría. El sitio debe reflejar eso: tema "Playa de Día" (cielo turquesa, arena clara, mar profundo), no "antro nocturno". Cualquier cambio futuro debe respetar esta narrativa visual y las 4 familias de color de marca.

## 4 Familias de Color (fijas, no inventar nuevas)

Todos los colores usan `oklch()` (no RGB/hex) por precisión perceptual.

| Familia | Hue | Tono actual | Rol hoy | Rol nuevo |
|---|---|---|---|---|
| **Navy** | 250 | Oscuro (lum 12–25%) | Fondo secciones | Texto/headings sobre claro |
| **Coral/Rojo** | 25 | `oklch(52% 0.19 25)` + claro `oklch(75% 0.17 25)` | Botones, badges, acentos | **Sin cambio** — acento primario |
| **Azul/Turquesa** | 195–210 | `oklch(70% 0.13 220)` + variantes | Eyebrows decorativos | Rampa de fondo "cielo → mar" |
| **Crema/Blanco** | 90 | `oklch(98% 0.005 90)` | Texto sobre oscuro | Superficies de cards, fondos botones |

## Arco visual: Noche → Día de Playa → Mar al Anochecer

La página no tiene cortes de color duros. Cada sección comparte su frontera con la siguiente (el stop final de un gradiente es el inicio del siguiente):

1. **Hero** (oscuro): video + degradado inferior que **abre** hacia Intro (no oscurece más). Texto blanco sin cambios.
2. **Intro** (claro): base crema cálido `oklch(97% 0.015 95)`, texto tinta navy, transición suave hacia Lineup.
3. **Lineup** (más profundo): arena clara → turquesa claro `oklch(85% 0.06 200)`, texto tinta navy. Cards con foto mantienen **overlay oscuro propio** (interno, no de sección).
4. **Schedule** (aún más profundo): profundiza el azul `oklch(80% 0.06 200)`, texto tinta navy. Cards con foto mantienen overlay oscuro propio.
5. **Tickets** (transición clave): fondo turquesa medio `oklch(78% 0.07 200)`. La foto de playa **lleva wash claro** (blanco/crema translúcido, no overlay oscuro) que abre en el centro y se cierra en bordes para integrar con los fondos vecinos. Texto tinta navy.
6. **Location** (profundo): azul mar `oklch(72% 0.08 200)`, texto tinta navy.
7. **Faq** (pre-cierre): oscurece a `oklch(65% 0.09 200)`, texto crema de nuevo (transición sutil).
8. **Footer** (profundo): mar al anochecer `oklch(58% 0.1 200)`, texto crema/blanco. Remata el arco.

**Nav (barra fija)** y **FloatingCta**: sin cambios, ya son sólidos independientes del fondo de sección.

## Efecto Hover: "Relleno de Agua"

Nuevo utilitario `.tf-btn` en `app/globals.css` (pseudo-elemento `::before` que crece de abajo hacia arriba):

```css
.tf-btn {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.tf-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 0;
}
.tf-btn:hover::before {
  transform: scaleY(1);
}
.tf-btn > * {
  position: relative;
  z-index: 1;
}
.tf-btn-fill-aqua::before { background: oklch(90% 0.06 200 / 0.4); }
```

**Dónde aplicarlo** (solo `className`, sin cambios de lógica/contenido):
- Hero: CTA "COMPRAR BOLETOS" → `className="tf-btn tf-btn-fill-aqua"`
- Tickets: 4 botones "COMPRAR" de cards → idem
- Footer: CTA → idem
- FloatingCta: botón fijo → idem

**Variante por fondo**: `tf-btn-fill-aqua` (wash turquesa claro, la única variante en uso hoy). Si se necesita un wash coral para un botón sobre fondo claro, agregar `.tf-btn-fill-coral::before { background: oklch(52% 0.19 25 / 0.25); }` siguiendo el mismo patrón (existió antes y se quitó por no tener ningún botón aplicándola).

## Tipografías (sin cambios)

- **Títulos**: Arvo (bold, serifs cálidos) vía `next/font/google`, registrada como `--font-title` en CSS.
- **Body**: Manrope (sans-serif moderno) vía `next/font/google`, registrada como `--font-body` en CSS.

**Regla**: nunca cambiar de familia de tipografía. Arvo + Manrope es la identidad.

## Reglas de Cards con Foto

Las tarjetas de artistas (Lineup) y días (Schedule) tienen **overlay oscuro PROPIO**, independiente del fondo de la sección. Esto es fijo:

```
[Foto] → overlay gradiente oscuro (de arriba a abajo, 0% → 94% opaquidad)
        ↓
    [Texto blanco legible]
```

Ese overlay **no cambia** al rediseñar fondos de sección. La foto respira sobre cualquier fondo detrás, y el texto siempre es legible.

## Checklist Visual (para el usuario después de implementar)

- [ ] Scroll de Hero a Intro se siente como amanecer (gradiente suave), no corte duro.
- [ ] Foto de Boletos (`bg-escoge-tu-pase.jpg`) es visible pero respetada por el wash claro — el contenido de la tarjeta (precios, botones, texto) es legible.
- [ ] Botones tienen efecto de "agua subiendo" al hover, suave y elegante.
- [ ] Todo el scroll de Intro a Footer es una rampa continua de claro a profundo sin cortes visibles entre secciones.
- [ ] Headings (tinta navy) son legibles sobre fondos claros/turquesa.
- [ ] Bordes de cards (crema/blanco sutiles) contrastan bien con fondos turquesa.

## Arquitectura CSS (CSS Modules)

Desde 2026-08-03 los estilos ya no viven inline en los componentes. Cada componente tiene su propio `ComponentName.module.css` junto al `.tsx`, importado como `styles` y aplicado vía `className`.

Reglas:
- **Keyframes globales**: todos los `@keyframes` (`tf-bob`, `tf-in`, `tf-letter`, `tf-tide`, `tf-ripple`, `tf-pulse`, `tf-flow-bg`, `tf-photo-reveal`) viven en `app/globals.css`, no en los módulos. **Importante**: si un `.module.css` referencia una de estas animaciones hay que envolver el nombre en `global(...)` (ej. `animation: global(tf-in) 1s ease;`) — Next.js hashea los nombres de animación referenciados dentro de un módulo aunque el `@keyframes` no esté definido ahí, y sin `global()` la animación se rompe en silencio (sin error de build ni de consola).
- **Valores dinámicos continuos** (scroll, posición del cursor, cálculos por índice de loop): se pasan como CSS custom properties vía `style={{ '--variable': valor } as React.CSSProperties}`, nunca como propiedad CSS literal inline. La clase del módulo las consume con `var(--variable, fallback)`.
- **Variantes discretas/booleanas** (abierto/cerrado, activo/inactivo, founder/no-founder): se resuelven con una clase modificadora compuesta (`className={\`${styles.card} ${open ? styles.cardOpen : ''}\`}`) y selectores compuestos/descendientes en el CSS (`.cardOpen .foo { ... }`), no con custom properties.
- Las clases globales existentes (`tf-btn`, `tf-panel-fill`, `tf-stack-panel`, `tf-carousel-track`, `tf-day-card`, `tf-lineup-desktop`/`tf-lineup-mobile`) se siguen usando tal cual, concatenadas junto a las clases del módulo (ej. `` `tf-btn ${styles.cta}` ``) — no se usa `composes:`.
- El helper `revealStyle()` en `useReveal.ts` devuelve solo `--reveal-*` custom properties; la clase compartida `components/reveal.module.css` (`.reveal`) las consume. Reusar ese patrón para cualquier componente nuevo que necesite el fade-in por scroll.

## Cómo cambiar algo en el futuro

1. **Ajuste de fondo de sección**: Editar el `background` de la sección en su componente `.tsx`. Ajustar hue solo si se necesita (manteniendo la familia), lum/croma para profundidad.
2. **Nuevo botón**: Agregar `className="tf-btn tf-btn-fill-{aqua|coral}"` si es un CTA primario.
3. **Texto sobre claro**: Usar siempre `oklch(20% 0.06 250)` (navy tinta) o más claro si necesario contraste. Nunca blanco sobre turquesa.
4. **Nueva sección**: Encajar su color dentro del arco Intro→Footer, compartiendo frontera con vecinos.
5. **Eyebrow**: Mantener `oklch(70% 0.13 220)` (azul) o coral si es alternancia; nunca crear nuevo color.

---

**Última actualización**: 2026-08-03 (migración de estilos inline a CSS Modules por componente)
