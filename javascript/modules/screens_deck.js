/**
 * Mazo de capturas en ventanas apiladas que rota solo.
 *
 * Contenedor con data-screensdeck y, como hijos directos, bloques imagen (<figure> con <img>
 * y <figcaption> opcional, que se pinta como título de la barra de la ventana).
 *
 * Opciones (data-screensdeck_<opción>):
 *   interval  segundos que cada captura está al frente (por defecto 4.5, mínimo 1.5)
 *   kenburns  'false' desactiva el zoom lento de la captura del frente
 *   depth     ventanas visibles en el mazo (por defecto 3)
 */
import { gsap } from 'gsap'
import { getConfigByAtt } from './attributesToConfigObj'

const attributeId = 'screensdeck'

const initDeck = root => {
	const config = getConfigByAtt(root, attributeId)
	const cards = Array.from(root.querySelectorAll(':scope > figure'))
	if (cards.length < 2) return

	const interval = Math.max(1.5, parseFloat(config.interval ?? '4.5') || 4.5)
	const kenBurns = config.kenburns !== 'false'
	const depth = Math.max(1, parseInt(config.depth ?? '3', 10) || 3)
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

	root.style.setProperty('--deck-depth', depth)
	root.setAttribute('role', 'region')
	root.setAttribute('aria-roledescription', 'carrusel')

	let order = cards.slice()
	let running = []
	let timer = null
	let visible = false
	let started = false
	let inView = false
	let flip = 1

	const slot = k => ({
		x: 0,
		rotation: 0,
		yPercent: -k * 4.5,
		scale: 1 - k * 0.06,
		opacity: k < depth ? 1 : 0,
		'--shade': Math.min(k * 0.05, 0.15),
		zIndex: 100 - k,
	})

	cards.forEach(card => {
		card.style.translate = 'none'
		card.style.scale = 'none'
	})

	if (reduced) {
		order.forEach((card, k) => gsap.set(card, { opacity: k === 0 ? 1 : 0, '--shade': 0, zIndex: 100 - k }))
	} else {
		order.forEach((card, k) => gsap.set(card, slot(k)))
	}

	root.classList.add('screens-deck-ready')

	const setActive = () => order.forEach((card, k) => card.setAttribute('aria-hidden', k === 0 ? 'false' : 'true'))
	setActive()

	const track = anim => {
		running.push(anim)
		anim.eventCallback('onComplete', () => {
			running = running.filter(a => a !== anim)
		})
		if (!visible) anim.pause()
		return anim
	}

	const startKenBurns = card => {
		if (!kenBurns || reduced || !card) return
		const img = card.querySelector('img')
		if (!img) return
		flip *= -1
		track(gsap.fromTo(img, { scale: 1.02, xPercent: 0, yPercent: 0 }, { scale: 1.07, xPercent: 1.5 * flip, yPercent: -1, duration: interval + 1.2, ease: 'none' }))
	}

	const nextCard = () => {
		const front = order[0]
		order = [...order.slice(1), front]
		setActive()

		if (reduced) {
			track(gsap.to(front, { opacity: 0, duration: 0.8, ease: 'power1.inOut' }))
			track(gsap.to(order[0], { opacity: 1, duration: 0.8, ease: 'power1.inOut' }))
			order.forEach((card, k) => gsap.set(card, { zIndex: 100 - k }))
		} else {
			const back = order.length - 1
			const tl = gsap.timeline()
			tl.set(front, { zIndex: 101 })
			tl.to(front, { x: '58%', yPercent: -6, rotation: 8, opacity: 0, duration: 0.85, ease: 'power3.in' })
			tl.set(front, { ...slot(back), opacity: 0 })
			tl.set(front.querySelector('img'), { scale: 1, xPercent: 0, yPercent: 0 })
			tl.to(front, { opacity: slot(back).opacity, duration: 0.5, ease: 'power1.out' })
			order.slice(0, -1).forEach((card, k) => {
				tl.to(card, { ...slot(k), duration: 0.95, ease: 'back.out(1.5)' }, 0.25 + k * 0.07)
			})
			track(tl)
		}

		startKenBurns(order[0])
	}

	const schedule = () => {
		timer = gsap.delayedCall(interval, () => {
			nextCard()
			schedule()
		})
		if (!visible) timer.pause()
	}

	const setVisible = value => {
		visible = value && document.visibilityState === 'visible'
		if (visible && !started) {
			started = true
			startKenBurns(order[0])
			schedule()
			return
		}
		running.forEach(a => (visible ? a.resume() : a.pause()))
		if (timer) visible ? timer.resume() : timer.pause()
	}

	new IntersectionObserver(
		([entry]) => {
			inView = entry.isIntersecting
			setVisible(inView)
		},
		{ threshold: 0.2 }
	).observe(root)

	document.addEventListener('visibilitychange', () => setVisible(inView))
}

document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll(`[data-${attributeId}]`).forEach(initDeck)
})
