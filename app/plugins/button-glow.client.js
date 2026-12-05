// One delegated listener feeds the cursor position to every glowing button (see _general.scss),
// and pulls the header Email button (with its light ring) a few px toward the cursor
export default defineNuxtPlugin(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const mouse = matchMedia('(hover: hover) and (pointer: fine)')

    // The ring eases toward its target every frame: a CSS transition restarts on each pointermove and stutters
    let magnet = null
    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0

    const tick = () => {
        x += (targetX - x) * 0.2
        y += (targetY - y) * 0.2
        const settled = Math.abs(targetX - x) < 0.05 && Math.abs(targetY - y) < 0.05
        if (settled) {
            x = targetX
            y = targetY
        }
        magnet.style.translate = x || y ? `${x}px ${y}px` : ''
        frame = settled ? 0 : requestAnimationFrame(tick)
    }

    const pull = (element, toX, toY) => {
        magnet = element
        targetX = toX
        targetY = toY
        frame ||= requestAnimationFrame(tick)
    }

    document.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return

        const button = event.target.closest?.('.btn-link, .nav-cta')
        if (!button) return

        const rect = button.getBoundingClientRect()
        button.style.setProperty('--mx', `${event.clientX - rect.left}px`)
        button.style.setProperty('--my', `${event.clientY - rect.top}px`)

        const ring = button.closest('.nav-cta-ring')
        if (!ring || still.matches || !mouse.matches) return

        // The box already includes the current pull, so remove it to measure from the resting center
        const box = ring.getBoundingClientRect()
        pull(ring, (event.clientX - box.left + x - box.width / 2) * 0.25, (event.clientY - box.top + y - box.height / 2) * 0.35)
    }, { passive: true })

    document.addEventListener('pointerout', (event) => {
        const ring = event.target.closest?.('.nav-cta-ring')
        if (ring && !ring.contains(event.relatedTarget)) pull(ring, 0, 0)
    }, { passive: true })
})
