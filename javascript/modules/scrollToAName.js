/**
 * Scroll to a name (anchor) on the page with smooth animation.
 *
 */

import { gsap } from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/all'

gsap.registerPlugin(ScrollToPlugin)

document.addEventListener('DOMContentLoaded', () => {
	// window.addEventListener('load', () => {
	const aNames = document.querySelectorAll('a[href*="#"]')
	if (!aNames.length) return
	let activeLenisTween = null

	// El hash de la URL (o el href de un <a>) no siempre es un ancla nuestra: apps
	// con rutas tipo SPA (p.ej. el dashboard de reservas de FluentBooking,
	// `/bookings#/`) usan el hash para su propio enrutado del lado del cliente, y
	// valores como "#/" o "#/alguna-ruta" no son selectores CSS válidos —
	// querySelector lanza SyntaxError en vez de simplemente no encontrar nada.
	// Try/catch para tratarlo igual que "no existe el ancla" en vez de romper la
	// carga de la página.
	const safeQuerySelector = selector => {
		try {
			return document.querySelector(selector)
		} catch {
			return null
		}
	}

	const getLayoutTop = element => {
		let top = 0
		let current = element
		while (current) {
			top += current.offsetTop
			current = current.offsetParent
		}
		return top
	}

	const getTargetScrollY = ({ target, offset = 0 }) => {
		if (typeof target === 'number') {
			return Math.max(0, target)
		}

		const targetElement = typeof target === 'string' ? safeQuerySelector(target) : target
		if (!targetElement) return null

		return Math.max(0, getLayoutTop(targetElement) - (offset ?? 0))
	}

	const scrollWithEngine = ({ target, offset, onComplete }) => {
		if (window.lenis && typeof window.lenis.scrollTo === 'function') {
			const targetY = getTargetScrollY({ target, offset: offset ?? 0 })
			if (targetY === null) return

			if (activeLenisTween) activeLenisTween.kill()

			// Detiene Lenis mientras dura el tween: si el usuario acaba de soltar un
			// gesto de trackpad, el navegador sigue disparando eventos wheel de inercia
			// (momentum scroll) durante uno o dos segundos más. Sin esto, Lenis procesa
			// esos eventos residuales con su scrollTo normal y compite con nuestro
			// scrollTo({ force: true }) de cada frame, desplazando la página tras
			// aterrizar en el ancla. Con isStopped, Lenis ignora wheel/touch por
			// completo (ver onWheel en node_modules/lenis/dist/lenis.mjs), pero
			// nuestras llamadas siguen funcionando porque pasan force:true. Mismo
			// patrón que Modal.jsx usa para bloquear el scroll de fondo (ver CLAUDE.md §14).
			window.lenis.stop()

			const tweenState = {
				y: window.lenis.animatedScroll ?? window.lenis.actualScroll ?? window.scrollY,
			}

			const resumeLenis = () => {
				activeLenisTween = null
				window.lenis.start()
			}

			activeLenisTween = gsap.to(tweenState, {
				y: targetY,
				duration: 0.7,
				ease: 'expo.inOut',
				overwrite: 'auto',
				onUpdate: () => {
					window.lenis.scrollTo(tweenState.y, { immediate: true, force: true })
				},
				onComplete: () => {
					resumeLenis()
					if (typeof onComplete === 'function') onComplete()
				},
				onInterrupt: resumeLenis,
			})
			return
		}

		const targetY = getTargetScrollY({ target, offset: offset ?? 0 })
		if (targetY === null) return

		gsap.to(window, {
			duration: 0.7,
			scrollTo: {
				y: targetY,
			},
			ease: 'expo.inOut',
			onComplete,
		})
	}

	const getScrollMarginTop = selector => {
		const element = typeof selector === 'string' ? safeQuerySelector(selector) : selector
		if (!element) return 0
		return parseFloat(getComputedStyle(element).scrollMarginTop) || 0
	}

	const linkToSamePage = linkElement => {
		const { origin, pathname, hash } = new URL(document.location)
		return (origin === linkElement.origin && pathname === linkElement.pathname) ?? false
	}

	const doScrollToAnchor = (target) => {
		const filteredTarget = target === 'top' ? false : target
		if (safeQuerySelector(`#${target}`) || !filteredTarget) {
			scrollWithEngine({
				target: filteredTarget ? `#${filteredTarget}` : 0,
				offset: filteredTarget ? getScrollMarginTop(`#${filteredTarget}`) : 0,
			})
		}
	}

	aNames.forEach(a => {
		const hrefValue = a.getAttribute('href')
		const hashPart = hrefValue.split('#')[1]

		if (!hashPart?.length) return

		// "misma página" no basta para asumir que es un ancla nuestra: apps con
		// rutas tipo SPA en la misma página (p.ej. el dashboard de FluentBooking,
		// `/bookings#/calendars`) tienen el mismo origin+pathname y un hash, pero
		// ese hash es una ruta de su propio router, no un id de esta página. Antes
		// de interceptar el click (preventDefault bloquea el cambio nativo de
		// location.hash del navegador, que es justo lo que ese router necesita) hay
		// que comprobar que el destino existe de verdad — mismo criterio que ya se
		// usa un poco más abajo para el otro caso ("link a otra URL").
		if (linkToSamePage(a) && (hashPart === 'top' || safeQuerySelector(`#${hashPart}`))) {
			a.addEventListener('click', e => {
				e.preventDefault()
				const href = e.currentTarget.getAttribute('href')
				if (!href || !href.includes('#')) return
				doScrollToAnchor(href.split('#')[1])
			})
		} else if (safeQuerySelector(`#${hashPart}`)) {
			// Link apunta a otra URL pero el elemento destino existe en esta página
			a.addEventListener('click', e => {
				e.preventDefault()
				doScrollToAnchor(hashPart)
			})
		}
	})

	if (window.location.hash) {
		const target = window.location.hash.split('#')[1]
		const targetSelector = `#${target}`

		const scrollToHashTarget = (attempt = 0) => {
			scrollWithEngine({
				target: targetSelector,
				offset: getScrollMarginTop(targetSelector),
				onComplete: () => {
					const expectedY = getTargetScrollY({ target: targetSelector, offset: getScrollMarginTop(targetSelector) })
					if (expectedY !== null && Math.abs(expectedY - window.scrollY) > 2 && attempt < 3) {
						scrollToHashTarget(attempt + 1)
						return
					}
					history.replaceState(null, '', window.location.pathname + window.location.search)
				},
			})
		}

		if (document.readyState === 'complete') {
			scrollToHashTarget()
		} else {
			window.addEventListener('load', () => scrollToHashTarget(), { once: true })
		}
	}

	// Preserve hash when switching languages with Polylang
	document.querySelectorAll('.lang-switcher a').forEach(a => {
		a.addEventListener('click', e => {
			const currentHash = window.location.hash
			if (currentHash && !new URL(a.href).hash) {
				e.preventDefault()
				window.location.href = a.href + currentHash
			}
		})
	})
})
