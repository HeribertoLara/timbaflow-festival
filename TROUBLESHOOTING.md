# Troubleshooting

Registro de problemas recurrentes durante el desarrollo y su causa raíz, para no volver a perder tiempo re-investigándolos.

## "Cannot read properties of null (reading 'removeChild')"

**Cuándo aparece**: en el navegador, con el servidor de desarrollo (`npm run dev`) corriendo, típicamente después de guardar varias ediciones seguidas a un componente cliente con `useEffect`/refs/animación por scroll (ej. `components/Lineup.tsx`).

**Causa raíz**: es un error de reconciliación de React, no un bug de la aplicación. Ocurre cuando el Fast Refresh de Next.js desmonta/remonta un componente mientras un callback asíncrono de una versión *anterior* del componente todavía está agendado y termina ejecutándose después — típicamente un `requestAnimationFrame` cuyo cleanup no lo cancela. Ese callback obsoleto toca nodos del DOM ya separados del documento (o llama a un `setState` de una instancia ya desmontada), y cuando React intenta reconciliar, termina llamando `removeChild` sobre un padre que ya no existe.

Se confirmó explícitamente en esta sesión: el error **desapareció por completo** después de reiniciar el servidor con caché limpia (`rm -rf .next` + `npm run dev`) y probar con una carga fresca del navegador — dos veces, con un recorrido completo de scroll + reload sin ningún error. Además, `npm run build` (producción) siempre compiló limpio en los mismos momentos en que el error aparecía en dev. Esto confirma que **no es un bug que llegue a producción** — es exclusivo del ciclo de guardado + Fast Refresh en desarrollo.

**Gap de código real que lo hace más probable** (ya corregido en `components/Lineup.tsx`): el `useEffect` que maneja el scroll de la rueda de artistas programaba `requestAnimationFrame(update)` en cada evento de scroll, pero su función de cleanup nunca llamaba a `cancelAnimationFrame`. Eso dejaba una ventana en la que un frame ya agendado podía ejecutarse después de que el efecto (o el componente) se hubiera desmontado. Fix aplicado:

```tsx
let rafId: number | null = null;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  rafId = requestAnimationFrame(update);
};
...
return () => {
  if (rafId !== null) cancelAnimationFrame(rafId);
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  breakpoint.removeEventListener("change", onBreakpointChange);
};
```

**Regla general para cualquier `useEffect` que agenda `requestAnimationFrame`/`setTimeout`/`setInterval` de forma condicional (no solo una vez al montar)**: guardar siempre el id devuelto y cancelarlo explícitamente en el cleanup, aunque "nunca debería pasar" en un flujo normal — es exactamente la clase de callback que sobrevive a un remount de Fast Refresh.

**Qué hacer si vuelve a aparecer**:
1. No asumir que es un bug real de inmediato.
2. Reiniciar el servidor de desarrollo con caché limpia:
   ```bash
   lsof -ti:3000 -sTCP:LISTEN | xargs -r kill
   rm -rf .next
   npm run dev
   ```
3. Recargar la página desde cero (no confiar en el estado que ya tenía el navegador) y volver a probar el flujo que falló.
4. Si el error persiste después de un reinicio limpio y una carga fresca, ahí sí es momento de investigarlo como un bug real — revisar primero cualquier `useEffect` con `requestAnimationFrame`/timers que no cancele su callback pendiente en el cleanup.
5. Si se estuvieron haciendo varias ediciones seguidas a un componente con efectos/refs pesados antes de que apareciera, preferir terminar la tanda de cambios y probar con un reinicio limpio al final, en vez de confiar en que el Fast Refresh reconcilie correctamente cada guardado intermedio.
