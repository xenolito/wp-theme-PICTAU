/**
 * Front-end JavaScript
 *
 * The JavaScript code you place here will be processed by esbuild. The output
 * file will be created at `../theme/js/script.min.js` and enqueued in
 * `../theme/functions.php`.
 *
 * For esbuild documentation, please see:
 * https://esbuild.github.io/
 */

import isTouch from './modules/isTouchDevice'

// import './modules/avif-webp'
import signature from '@xenolito/console-signature'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { OverlayScrollbars } from 'overlayscrollbars'
import './modules/contactForm7'
import './modules/modalContactForm7'
import './modules/formConditionalFields'
import './modules/formPreset'
// import './modules/desktopMenuNav'
import './modules/desktopMenuNavAnchor'
import './modules/mobileMenuNav'
// import './modules/darkMode-default-dark'
import './modules/smooth_scroll'
import './modules/fluentbooking_timezone_dropdown_upward' // ! Only for fluentbooking plugin, to fix the timezone dropdown that opens upward and is cut off by the modal's overflow:hidden
// import './modules/scrollTrigger_rive'
// import './modules/scrollTrigger_css-class'
import './modules/scrollTriggerHorizontal'
// import './modules/scrollTriggerOverlapVertical'
// import './modules/scrollTrigger_pin'
// import './modules/animation_scrollTriggered'
import './modules/animation_counter'
// import './modules/animation_split_text'
// import './modules/animation_blur_chars'
// import './modules/animation_headers'
import './modules/animation_any'
// import './modules/animation_float'
// import './modules/pointer_tilt'
import './modules/screens_deck'
import './modules/marquee'
import './modules/testimonials-splide'
import './modules/hero_slider'
// import './modules/imgcompare'
import './modules/faqs'
// import './modules/mouse_pointer'
// import './modules/parallax_header'
// import './modules/parallax_footer'
// import './modules/effect_stroke_chars'
// import './modules/bg_body_color_change'
// import './modules/webgl_animBg'
import './modules/logosGridFilter'
// import './modules/video_play_scrolltriggered'
// import './modules/navigation_dot'
import './modules/scrollToAName'
// import './modules/style-header-by-section'
import './modules/video-trigger'
import './modules/social_share_buttons'
// import './modules/browser_lang_redirection'
// import './modules/event_selector'
import './modules/webgl_dots_connected_anim'
// import './modules/webgl_grid_background'
// import './modules/image_mask_animated'
// import './modules/stickysection'
// import './modules/parallax'
// import './modules/fix_chatbot_meow_lenis'
import './modules/swiper-product-showcase'
// import './modules/__intro_anim' //! remove/update. This is a specific intro animation for the home page slider for this customer.
import { initImageLoaderCover } from './modules/imageLoaderCover'
import { initCatalogMenu } from './modules/catalogMenu'
import './modules/lang_switcher'

document.addEventListener('DOMContentLoaded', () => {
	checkIfTouchDevice()
	signature({ url: 'https://www.thinkingmark.com' })
	setScrollBars()
	initCatalogMenu()

	if (!document.querySelector('#masthead')) return
	// setPageTransitions()
	const body = document.querySelector('body')

	if (body.classList.contains('fixed-header')) {
		animateFixedHeaderOnScroll()
	} else if (body.classList.contains('fixed-autohide-header')) {
		setupAutoHideHeader()
	}
	// setBackgrounds()
})

// Callbacks for CPT Slides (optional)
const sliderInit = (window.sliderInit = (index, splide) => {
	// Single-slide mode: splide is null — find the slide directly in the DOM
	const activeSlide = splide?.root ? splide.Components.Slides.getAt(splide.index).slide : document.querySelector('[data-heroslider] .splide__slide')
	if (!activeSlide) return
	activateHeroSlide(activeSlide)
})

// Igual que arriba, pero para un ".slider.anim-intro" estático que no usa el shortcode
// [hero-slider] (sin Splide, sin data-heroslider): páginas con un único hero fijo que
// combina [video-bg] + .slider-cover + <h1 data-anim_any>. Se ejecuta una única vez, en
// window.load, ya que aquí no hay transiciones de slide que reprocesar.
window.addEventListener('load', () => {
	document.querySelectorAll('.slider.anim-intro').forEach(section => {
		// Las secciones envueltas por [hero-slider] ya las gestiona sliderInit por slide activo
		if (section.querySelector('[data-heroslider]')) return
		activateHeroSlide(section)
	})
})

// Dispara la animación data-anim_any del <h1> del slide/sección (normalmente con
// autoplay="0", a la espera de un .play() externo que arranque su cadena nextanim hacia el
// resto de elementos) y revela su .slider-cover cuando el vídeo de fondo ([video-bg], si lo
// hay) esté listo para reproducirse. Se llama tanto desde sliderInit (por cada slide del
// hero-slider que se activa: montaje inicial + cada transición) como desde el fallback de
// arriba para secciones ".slider.anim-intro" estáticas sin Splide. Solo se ejecuta una vez
// por elemento (revealSlideCover se guarda en su propio dataset).
const activateHeroSlide = el => {
	el.querySelector('h1[data-anim_any]')?.headerAnimation?.play()
	revealSlideCover(el)
}

// Revela el .slider-cover (overlay negro) de un slide/sección cuando su vídeo de fondo
// ([video-bg]) ya está listo para reproducirse (o inmediatamente si no tiene vídeo).
const revealSlideCover = activeSlide => {
	const cover = activeSlide.querySelector('.slider-cover')
	if (!cover || cover.dataset.covered === 'done') return

	const fadeCover = () => {
		if (cover.dataset.covered === 'done') return
		cover.dataset.covered = 'done'
		gsap.to(cover, {
			opacity: 0,
			duration: 1.2,
			ease: 'power2.out',
			onComplete: () => {
				cover.style.pointerEvents = 'none'
			},
		})
	}

	const video = activeSlide.querySelector('.video-bg')
	if (!video) {
		fadeCover()
		return
	}

	if (!video.autoplay) video.play()

	if (video.readyState >= 3) {
		fadeCover()
	} else {
		video.addEventListener('loadeddata', fadeCover, { once: true })
		video.addEventListener('error', fadeCover, { once: true })
	}
}

const setPageTransitions = () => {
	window.addEventListener('load', () => {
		const transition = document.querySelector('.pct-page-transition-2')
		const anchors = document.querySelectorAll('a:not([href^="#"]):not([target="_blank"])')
		window.pageTransition = true

		setTimeout(() => {
			transition.classList.remove('is-active')
		}, 500)

		anchors.forEach(anchor => {
			anchor.addEventListener('click', e => {
				e.preventDefault()
				let target = e.currentTarget
				transition.classList.add('is-active')
				console.log(target)
				setTimeout(() => {
					document.location.href = target
				}, 500)
			})
		})
	})
}

const checkIfTouchDevice = () => {
	if (isTouch()) document.documentElement.classList.add('touch-device')
}

const setScrollBars = () => {
	window.overlayscrollbars = OverlayScrollbars(document.querySelector('body'), {
		paddingAbsolute: false,
		showNativeOverlaidScrollbars: false,
		update: {
			elementEvents: [['.faq-question', 'click']],
			// `style` se observa siempre por defecto (no es opcional), y GSAP escribe
			// inline style en cada tick sobre los spans de SplitType. Con animaciones
			// infinitas (cyclecontent/cyclecontentinline, cursor del typewriter) eso
			// dispara un recalculo de OverlayScrollbars ~60fps mientras el elemento
			// está en viewport y corriendo. Ninguna animación de animation_any.js anima
			// `height` (todo es opacity/transform/scale, solo compositor), así que
			// ignorar mutaciones dentro de [data-anim_any] es seguro: nunca cambian el
			// scrollHeight real de la página. Si en el futuro se añade una animación
			// que sí afecte al layout (p.ej. un reveal por height), esa mutación
			// también se ignoraría aquí y habría que excluirla explícitamente.
			// Mismo caso con [data-testimonials]: Splide (testimonials-splide.js)
			// escribe transform inline sobre .splide__track/.splide__list en cada
			// transición, y con autoplay (.auto-slide) eso se repite indefinidamente
			// mientras el carrusel esté en viewport. fixedWidth + slides horizontales
			// → nunca afecta al scrollHeight de la página, así que también es seguro
			// ignorarlo aquí.
			ignoreMutation: mutation => {
				const target = mutation.target.nodeType === Node.ELEMENT_NODE ? mutation.target : mutation.target.parentElement
				return !!target?.closest('[data-anim_any], [data-testimonials]')
			},
		},
		scrollbars: {
			theme: 'os-theme-dark',
			visibility: 'auto',
			autoHide: 'always',
			autoHideDelay: 1300,
			autoHideSuspend: false,
			dragScroll: true,
			clickScroll: false,
			// pointers: ['mouse', 'touch', 'pen'],
			pointers: ['mouse', 'touch'],
		},
		overflow: {
			x: 'clip',
			// y: 'scroll',
		},
	})
}

const setupAutoHideHeader = () => {
	// console.log('auto hide header SETUP', window.pictauMobileNav.showing);
	const headerAnimation = gsap
		.from('#masthead', {
			yPercent: -100,
			// paused: true,
			duration: 0.5,
			ease: 'power2.out',
		})
		.progress(1)

	ScrollTrigger.create({
		start: 'top top',
		end: 'max',
		onUpdate: self => {
			if (window.pictauMobileNav.showing && self.direction !== -1) window.pictauMobileNav.reset()
			if (self.direction === -1) {
				// scrolling towards top of the page
				headerAnimation.play()
			} else {
				headerAnimation.reverse()
			}
		},
		invalidateOnRefresh: true,
		markers: true,
	})
}

const animateFixedHeaderOnScroll = () => {
	const body = document.querySelector('body')
	const header = document.querySelector('#masthead')

	const target = document.querySelector('#content .slider') ?? document.querySelector('#content .entry-header') ?? document.querySelector('#content .transparent-header')

	const headerHeight = () => {
		return header.getBoundingClientRect().height
	}

	const headerDim = header.getBoundingClientRect()

	const setHeaderScrolledStatus = status => {
		if (status) {
			header.classList.add('scrolledHeader')
			body.classList.add('scrolledHeader')
		} else {
			header.classList.remove('scrolledHeader')
			body.classList.remove('scrolledHeader')
		}
	}

	const st = ScrollTrigger.create({
		trigger: target,
		start: () => `bottom top+=${headerHeight()}px`,
		onEnter: () => {
			setHeaderScrolledStatus(true)
		},
		onLeaveBack: () => {
			setHeaderScrolledStatus(false)
		},
		markers: false,
	})
}
