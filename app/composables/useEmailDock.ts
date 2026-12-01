import { onMounted, onBeforeUnmount } from 'vue'

// Shows the floating Email button only once the header one has scrolled out above the viewport
export const useEmailDock = () => {
    let observer: IntersectionObserver | undefined

    onMounted(() => {
        const dock = document.querySelector<HTMLElement>('.nav-cta-dock')
        const header = document.querySelector<HTMLElement>('.nav-cta-ring:not(.nav-cta-dock)')
        if (!dock || !header) return

        observer = new IntersectionObserver(([entry]) => {
            const docked = !entry!.isIntersecting && entry!.boundingClientRect.top < 0

            dock.classList.toggle('is-docked', docked)
            dock.inert = !docked
        })

        observer.observe(header)
    })

    onBeforeUnmount(() => observer?.disconnect())
}
