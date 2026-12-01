import { onMounted, onBeforeUnmount } from 'vue'

// The carousels are server-only markup (hydrate-never): this syncs each [data-carousel] with the dots that follow it
export const useCarouselDots = () => {
    const cleanups: (() => void)[] = []

    onMounted(() => {
        document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((track) => {
            const dots = Array.from(track.nextElementSibling?.children ?? [])
            if (!dots.length) return

            let frame = 0

            const update = () => {
                frame = 0
                const first = track.firstElementChild as HTMLElement | null
                if (!first) return

                const step = first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || '0')
                const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2
                const active = atEnd ? dots.length - 1 : Math.min(dots.length - 1, Math.round(track.scrollLeft / step))

                dots.forEach((dot, i) => dot.classList.toggle('is-active', i === active))
            }

            const onScroll = () => {
                if (!frame) frame = requestAnimationFrame(update)
            }

            track.addEventListener('scroll', onScroll, { passive: true })
            cleanups.push(() => {
                track.removeEventListener('scroll', onScroll)
                cancelAnimationFrame(frame)
            })
        })
    })

    onBeforeUnmount(() => cleanups.forEach((cleanup) => cleanup()))
}
