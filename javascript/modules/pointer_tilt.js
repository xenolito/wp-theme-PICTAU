/**
 * Pointer tilt: inclina un elemento hacia la posición del puntero.
 *
 * Uso: <div data-pointer_tilt data-pointer_tilt_max="10" data-pointer_tilt_area="section">
 *
 * El módulo no aplica ningún transform: escribe en el elemento las variables CSS
 * --pointer-tilt-x y --pointer-tilt-y (grados) y --pointer-x / --pointer-y (posición
 * normalizada de -1 a 1), suavizadas, para que el CSS del componente las use
 * (p. ej. transform: rotateX(var(--pointer-tilt-x)) rotateY(var(--pointer-tilt-y))).
 * Mientras el puntero está dentro del área, el elemento lleva la clase is-pointer-tilting.
 *
 * Opciones (data-pointer_tilt_<opción>):
 *   max    — inclinación máxima en grados. Por defecto 8.
 *   area   — dónde se escucha el puntero: "window", "self" o un selector que se busca
 *            con closest() desde el elemento. Por defecto "section".
 *   ease   — suavizado por fotograma (0–1) mientras sigue al puntero. Por defecto 0.08.
 *   until  — selector de un elemento dentro del área en cuyo borde superior termina la
 *            zona activa; por debajo de él el puntero cuenta como fuera. Opcional.
 *   return — duración (s) de la vuelta a 0 al salir el puntero de la zona, con aceleración
 *            y frenada suaves. Por defecto 1.6.
 *   invert — "true" invierte el sentido de la inclinación.
 *
 * No se activa con prefers-reduced-motion: reduce ni en dispositivos sin puntero fino.
 */

import { getConfigByAtt } from './attributesToConfigObj'

const lerp = (a, b, n) => a + (b - a) * n
const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

class PointerTilt {
	constructor(element, config) {
		this.el = element
		this.max = Number(config.max ?? 8)
		this.ease = Number(config.ease ?? 0.08)
		this.sign = config.invert === 'true' ? -1 : 1
		this.returnDuration = Number(config.return ?? 1.6) * 1000
		this.returning = null
		this.area = this.resolveArea(config.area ?? 'section')
		this.until = config.until ? this.leaveTarget().querySelector(config.until) : null
		this.inside = false
		this.target = { x: 0, y: 0 }
		this.current = { x: 0, y: 0 }
		this.raf = null
		this.visible = false

		this.onMove = this.onMove.bind(this)
		this.onLeave = this.onLeave.bind(this)
		this.render = this.render.bind(this)

		this.observe()
	}

	resolveArea(area) {
		if (area === 'window') return window
		if (area === 'self') return this.el
		return this.el.closest(area) || window
	}

	observe() {
		const observer = new IntersectionObserver(entries => {
			entries.forEach(entry => {
				this.visible = entry.isIntersecting
				if (this.visible) {
					this.area.addEventListener('pointermove', this.onMove, { passive: true })
					this.leaveTarget().addEventListener('pointerleave', this.onLeave)
				} else {
					this.area.removeEventListener('pointermove', this.onMove)
					this.leaveTarget().removeEventListener('pointerleave', this.onLeave)
					this.onLeave()
				}
			})
		})
		observer.observe(this.el)
	}

	leaveTarget() {
		return this.area === window ? document.documentElement : this.area
	}

	zone() {
		const area = this.area === window ? { top: 0, bottom: window.innerHeight, width: window.innerWidth } : this.area.getBoundingClientRect()
		const bottom = this.until ? Math.min(area.bottom, this.until.getBoundingClientRect().top) : area.bottom
		return { bottom, width: area.width, height: Math.max(1, bottom - area.top) }
	}

	onMove(e) {
		if (e.pointerType && e.pointerType !== 'mouse') return

		const bounds = this.zone()
		if (e.clientY > bounds.bottom) {
			this.onLeave()
			return
		}

		const rect = this.el.getBoundingClientRect()
		const nx = clamp((e.clientX - (rect.left + rect.width / 2)) / (bounds.width / 2), -1, 1)
		const ny = clamp((e.clientY - (rect.top + rect.height / 2)) / (bounds.height / 2), -1, 1)

		this.target.x = nx
		this.target.y = ny
		this.returning = null
		this.inside = true
		this.el.classList.add('is-pointer-tilting')
		this.start()
	}

	onLeave() {
		if (!this.inside) return
		this.inside = false
		this.target.x = 0
		this.target.y = 0
		this.el.classList.remove('is-pointer-tilting')
		this.returning = { from: { ...this.current }, start: performance.now() }
		this.start()
	}

	start() {
		if (!this.raf) this.raf = requestAnimationFrame(this.render)
	}

	render(now = performance.now()) {
		if (this.returning) {
			const t = this.returnDuration > 0 ? clamp((now - this.returning.start) / this.returnDuration, 0, 1) : 1
			const k = 1 - easeInOutCubic(t)
			this.current.x = this.returning.from.x * k
			this.current.y = this.returning.from.y * k
			if (t === 1) this.returning = null
		} else {
			this.current.x = lerp(this.current.x, this.target.x, this.ease)
			this.current.y = lerp(this.current.y, this.target.y, this.ease)
		}

		const style = this.el.style
		style.setProperty('--pointer-x', this.current.x.toFixed(4))
		style.setProperty('--pointer-y', this.current.y.toFixed(4))
		style.setProperty('--pointer-tilt-x', `${(-this.current.y * this.max * this.sign).toFixed(3)}deg`)
		style.setProperty('--pointer-tilt-y', `${(this.current.x * this.max * this.sign).toFixed(3)}deg`)

		const settled = Math.abs(this.target.x - this.current.x) < 0.001 && Math.abs(this.target.y - this.current.y) < 0.001
		this.raf = settled ? null : requestAnimationFrame(this.render)
	}
}

document.addEventListener('DOMContentLoaded', () => {
	const attributeId = 'pointer_tilt'
	const elements = document.querySelectorAll(`[data-${attributeId}]`)

	if (!elements.length) return
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
	if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

	elements.forEach(element => {
		element.pointerTilt = new PointerTilt(element, getConfigByAtt(element, attributeId))
	})
})
