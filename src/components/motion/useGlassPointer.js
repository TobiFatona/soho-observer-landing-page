import { useCallback, useRef } from 'react'

/* Feeds the pointer position to the liquid-glass card styles as --mx/--my.
   Both card families in index.css (.problem-card, .solution-card) read those
   two properties to place their lens and their specular highlight.

   The values are written straight to the node rather than held in state: this
   fires on every pointer sample, and the eased travel of the lens is the CSS
   transition on --mx/--my — the properties are registered with @property, so
   they interpolate — not a re-render. */
export default function useGlassPointer() {
  const ref = useRef(null)

  const onPointerMove = useCallback((event) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`)
    el.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`)
  }, [])

  return { ref, onPointerMove }
}
