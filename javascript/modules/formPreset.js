/**
 * Preset fields of a form already on the page from triggers placed outside it (option cards, buttons).
 *
 * Trigger element:
 *   data-formpreset="<selector of the element that contains the form>"
 *   data-formpreset_names="<field name>|<field name 2>"
 *   data-formpreset_values="<value>|<value 2>"
 *
 * On click it sets the values (a select only takes a value that exists among its options) and
 * dispatches a non-bubbling change event on each field. Triggers of the same form get
 * aria-pressed="true" while the form holds their values, also when the user changes the fields
 * by hand or the form is reset. If the first preset field is not visible, it scrolls to the
 * target element (respecting its scroll-margin-top).
 *
 * Elements that are not natively interactive get role="button" and tabindex="0". Any element
 * with role="button" that is not a button or a link is also activated with Enter and Space.
 */

import { getConfigByAtt } from './attributesToConfigObj'

document.addEventListener('DOMContentLoaded', () => {
	const attributeId = 'formpreset'
	const forms = new Map()

	document.querySelectorAll(`[data-${attributeId}]`).forEach(trigger => {
		const { formpreset: selector, names, values } = getConfigByAtt(trigger, attributeId, true)
		const target = selector ? document.querySelector(selector) : null
		const form = target?.querySelector('form')
		if (!form) return

		const valueList = values ? values.split('|') : []
		const fields = (names ? names.split('|') : [])
			.map((name, i) => ({ field: form.querySelector(`[name="${name.trim()}"]`), value: valueList[i] ?? '' }))
			.filter(({ field }) => field)
		if (!fields.length) return

		trigger.formPreset = { target, form, fields }

		if (!['BUTTON', 'A'].includes(trigger.tagName)) {
			trigger.setAttribute('role', 'button')
			if (!trigger.hasAttribute('tabindex')) trigger.tabIndex = 0
		}

		if (!forms.has(form)) forms.set(form, [])
		forms.get(form).push(trigger)
	})

	const holdsValues = trigger => trigger.formPreset.fields.every(({ field, value }) => field.value === value)

	const syncPressed = form => {
		forms.get(form).forEach(trigger => trigger.setAttribute('aria-pressed', String(holdsValues(trigger))))
	}

	const scrollIfHidden = ({ target, fields }) => {
		const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
		const rect = fields[0].field.getBoundingClientRect()
		if (rect.top >= margin && rect.bottom <= window.innerHeight) return

		if (window.lenis && typeof window.lenis.scrollTo === 'function') {
			window.lenis.scrollTo(target, { offset: -margin })
			return
		}

		target.scrollIntoView({ behavior: 'smooth', block: 'start' })
	}

	const apply = trigger => {
		const { form, fields } = trigger.formPreset

		fields.forEach(({ field, value }) => {
			if (field.tagName === 'SELECT') {
				field.value = [...field.options].some(option => option.value === value) ? value : ''
			} else {
				field.value = value
			}
			field.dispatchEvent(new Event('change'))
		})

		syncPressed(form)
		scrollIfHidden(trigger.formPreset)
	}

	forms.forEach((triggers, form) => {
		const watched = new Set(triggers.flatMap(trigger => trigger.formPreset.fields.map(({ field }) => field)))
		watched.forEach(field => field.addEventListener('change', () => syncPressed(form)))
		form.addEventListener('reset', () => setTimeout(() => syncPressed(form)))
		syncPressed(form)
	})

	document.addEventListener('click', e => {
		const trigger = e.target.closest(`[data-${attributeId}]`)
		if (!trigger?.formPreset) return

		e.preventDefault()
		apply(trigger)
	})

	document.addEventListener('keydown', e => {
		if (e.key !== 'Enter' && e.key !== ' ') return

		const element = e.target
		if (!(element instanceof HTMLElement) || element.getAttribute('role') !== 'button' || element.matches('button, a, input, select, textarea')) return

		e.preventDefault()
		element.click()
	})
})
