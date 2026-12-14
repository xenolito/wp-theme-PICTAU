/**
 * Show a group of form fields only while another field of the same form has certain values.
 *
 * Group element (inside the <form>, e.g. a <div> in a Contact Form 7 template):
 *   data-showif="<name of the controlling field>"
 *   data-showif_values="<value>|<value 2>"   values of the controlling field that show the group
 *
 * While hidden, the group gets the `hidden` attribute and its fields are disabled, so they are
 * neither validated nor sent. The controlling field can be a select, an input or a radio/checkbox
 * group. Reacts to its change event (also when dispatched without bubbling by other modules,
 * like modalContactForm7 or formPreset) and to the form reset.
 */

import { getConfigByAtt } from './attributesToConfigObj'

document.addEventListener('DOMContentLoaded', () => {
	const attributeId = 'showif'
	const groups = document.querySelectorAll(`form [data-${attributeId}]`)

	if (!groups.length) return

	groups.forEach(group => {
		const form = group.closest('form')
		const { showif: name, values } = getConfigByAtt(group, attributeId, true)
		if (!name) return

		const controls = [...form.querySelectorAll(`[name="${name}"]`)]
		if (!controls.length) return

		const accepted = values ? values.split('|').map(value => value.trim()) : []
		const fields = group.querySelectorAll('input, select, textarea')

		const update = () => {
			const current = controls.filter(control => !['radio', 'checkbox'].includes(control.type) || control.checked).map(control => control.value)
			const show = current.some(value => accepted.includes(value))

			group.hidden = !show
			fields.forEach(field => {
				field.disabled = !show
			})
		}

		controls.forEach(control => control.addEventListener('change', update))
		form.addEventListener('reset', () => setTimeout(update))
		update()
	})
})
