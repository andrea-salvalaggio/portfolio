import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h } from 'vue'
import { useCarouselDots } from '~/composables/useCarouselDots'

const CARD = 300
const GAP = 8

const buildCarousel = (count: number) => {
    const track = document.createElement('ul')
    track.dataset.carousel = ''
    track.style.columnGap = `${GAP}px`
    Object.defineProperty(track, 'clientWidth', { value: 360 })
    Object.defineProperty(track, 'scrollWidth', { value: count * (CARD + GAP) })

    for (let i = 0; i < count; i++) {
        const card = document.createElement('li')
        Object.defineProperty(card, 'offsetWidth', { value: CARD })
        track.appendChild(card)
    }

    const dots = document.createElement('div')
    dots.innerHTML = '<span></span>'.repeat(count)
    document.body.append(track, dots)

    return { track, dots: Array.from(dots.children) }
}

const scrollTo = (track: HTMLElement, left: number) => {
    track.scrollLeft = left
    track.dispatchEvent(new Event('scroll'))
}

const activeIndex = (dots: Element[]) => dots.findIndex((dot) => dot.classList.contains('is-active'))

describe('useCarouselDots', () => {
    beforeEach(() => {
        document.body.innerHTML = ''
        vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
            cb(0)
            return 0
        })
    })

    it('moves the active dot with the scroll position, and marks the last one at the end', () => {
        const { track, dots } = buildCarousel(3)
        createApp(defineComponent({ setup: () => (useCarouselDots(), () => h('div')) })).mount(document.createElement('div'))

        scrollTo(track, CARD + GAP)
        expect(activeIndex(dots)).toBe(1)

        scrollTo(track, 20)
        expect(activeIndex(dots)).toBe(0)

        scrollTo(track, 3 * (CARD + GAP) - 360)
        expect(activeIndex(dots)).toBe(2)
    })
})
