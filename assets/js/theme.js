/*!
 * Script de cambio de tema (Claro/Oscuro/Auto)
 * Basado en el ejemplo oficial de Bootstrap 5.3
 */

(() => {
    'use strict'

    // --- FUNCIONES DE ALMACENAMIENTO ---
    // Guardamos la preferencia del usuario en el navegador (localStorage)
    // para que se mantenga al recargar la página o volver más tarde.
    const getStoredTheme = () => localStorage.getItem('theme')
    const setStoredTheme = theme => localStorage.setItem('theme', theme)

    // --- DETERMINAR TEMA PREFERIDO ---
    const getPreferredTheme = () => {
        const storedTheme = getStoredTheme()

        // 1. Si el usuario ya eligió un tema manualmente, usamos ese.
        if (storedTheme) {
            return storedTheme
        }

        // 2. Si no, preguntamos al sistema operativo si prefiere modo oscuro.
        // window.matchMedia es como una media query de CSS pero en JS.
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }

    // --- APLICAR TEMA ---
    // Esta función hace el cambio real en el HTML.
    const setTheme = theme => {
        if (theme === 'auto') {
            // Si es 'auto', dependemos de lo que diga el sistema operativo en ese momento.
            document.documentElement.setAttribute('data-bs-theme', (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
        } else {
            // Si es 'dark' o 'light', lo forzamos poniendo el atributo data-bs-theme en la etiqueta <html>.
            // Bootstrap usa este atributo para cambiar sus variables CSS.
            document.documentElement.setAttribute('data-bs-theme', theme)
        }
    }

    // Aplicamos el tema inmediatamente al cargar el script (para evitar parpadeos)
    setTheme(getPreferredTheme())

    // --- ACTUALIZAR INTERFAZ (BOTONES) ---
    // Cambia el icono del botón principal y marca la opción activa en el menú desplegable.
    const showActiveTheme = (theme, focus = false) => {
        const themeSwitcher = document.querySelector('#bd-theme')

        if (!themeSwitcher) {
            return
        }

        const themeSwitcherText = document.querySelector('#bd-theme-text')
        const activeThemeIcon = document.querySelector('.theme-icon-active use')
        const btnToActive = document.querySelector(`[data-bs-theme-value="${theme}"]`)
        const svgOfActiveBtn = btnToActive.querySelector('svg use').getAttribute('href')

        // Desactivamos todos los botones primero
        document.querySelectorAll('[data-bs-theme-value]').forEach(element => {
            element.classList.remove('active')
            element.setAttribute('aria-pressed', 'false')
        })

        // Activamos el botón seleccionado
        btnToActive.classList.add('active')
        btnToActive.setAttribute('aria-pressed', 'true')

        // Cambiamos el icono del botón principal para que coincida con la selección
        activeThemeIcon.setAttribute('href', svgOfActiveBtn)

        // Actualizamos etiquetas de accesibilidad (ARIA)
        const themeSwitcherLabel = `${themeSwitcherText.textContent} (${btnToActive.dataset.bsThemeValue})`
        themeSwitcher.setAttribute('aria-label', themeSwitcherLabel)

        if (focus) {
            themeSwitcher.focus()
        }
    }

    // --- EVENT LISTENER: CAMBIO DE SISTEMA ---
    // Si el usuario tiene puesto "Auto" y cambia la configuración de su SO (ej: se hace de noche),
    // el sitio reaccionará automáticamente.
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        const storedTheme = getStoredTheme()
        if (storedTheme !== 'light' && storedTheme !== 'dark') {
            setTheme(getPreferredTheme())
        }
    })

    // --- INICIALIZACIÓN ---
    // Cuando el DOM (HTML) esté listo, configuramos los botones.
    window.addEventListener('DOMContentLoaded', () => {
        showActiveTheme(getPreferredTheme())

        document.querySelectorAll('[data-bs-theme-value]').forEach(toggle => {
            toggle.addEventListener('click', () => {
                const theme = toggle.getAttribute('data-bs-theme-value')
                setStoredTheme(theme) // Guardamos la elección
                setTheme(theme)       // Aplicamos el cambio visual
                showActiveTheme(theme, true) // Actualizamos los iconos
            })
        })
    })
})()
