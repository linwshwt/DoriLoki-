
'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // =====================================
    // MENÚ HAMBURGUESA
    // =====================================

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {

        function closeMenu() {
            navLinks.classList.remove('open');

            menuToggle.setAttribute(
                'aria-expanded', 'false'
            );

            menuToggle.setAttribute(
                'aria-label', 'Abrir menú'
            );
        }

        menuToggle.addEventListener('click', () => {

            const isOpen = navLinks.classList.toggle('open');

            menuToggle.setAttribute(
                'aria-expanded', String(isOpen)
            );

            menuToggle.setAttribute(
                'aria-label',
                isOpen ? 'Cerrar menú' : 'Abrir menú'
            );
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        document.addEventListener('keydown', event => {

            if (event.key === 'Escape') {
                closeMenu();
            }

        });
    }


    // =====================================
    // BANCOS DESPLEGABLES
    // =====================================

    const banks = document.querySelectorAll('.bank');

    banks.forEach(bank => {

        bank.addEventListener('toggle', () => {

            if (!bank.open) return;

            banks.forEach(other => {

                if (other !== bank) {
                    other.open = false;
                }

            });

        });

    });


    // =====================================
    // NOTIFICACIONES
    // =====================================

    const toast = document.getElementById('toast');

    let toastTimer;

    function notify(message) {

        if (!toast) return;

        clearTimeout(toastTimer);

        toast.textContent = message;
        toast.hidden = false;

        toastTimer = setTimeout(() => {
            toast.hidden = true;
        }, 2800);

    }


    // =====================================
    // COPIAR TEXTO
    // =====================================

    async function copyText(text) {

        if (navigator.clipboard && window.isSecureContext) {

            try {
                await navigator.clipboard.writeText(text);
                return;
            } catch (error) {
                // Intentar método alternativo
            }

        }

        const field = document.createElement('textarea');

        field.value = text;
        field.setAttribute('readonly', '');

        field.style.position = 'fixed';
        field.style.left = '-9999px';

        document.body.appendChild(field);

        field.select();
        field.setSelectionRange(0, text.length);

        let copied = false;

        try {
            copied = document.execCommand('copy');
        } finally {
            field.remove();
        }

        if (!copied) {
            throw new Error('No se pudo copiar');
        }

    }


    // =====================================
    // BOTONES PARA COPIAR CUENTAS
    // =====================================

    document.querySelectorAll('.copy-button').forEach(button => {

        const originalText = button.textContent.trim();

        let buttonTimer;

        button.addEventListener('click', async () => {

            const account = document.getElementById(
                button.dataset.copy
            );

            if (!account) return;

            try {

                await copyText(account.textContent.trim());

                clearTimeout(buttonTimer);

                button.textContent = '¡Copiado!';
                button.classList.add('copied');

                notify('Número de cuenta copiado');

                buttonTimer = setTimeout(() => {

                    button.textContent = originalText;
                    button.classList.remove('copied');

                }, 2500);

            } catch (error) {

                notify('Selecciona y copia el número manualmente.');

            }

        });

    });


    // =====================================
    // NAVEGACIÓN INFERIOR
    // =====================================

    const bottomLinks = [
        ...document.querySelectorAll('.bottom-nav a')
    ];

    const sections = bottomLinks
        .map(link => document.getElementById(link.dataset.section))
        .filter(Boolean);

    let ticking = false;

    function updateNavigation() {

        if (sections.length === 0) {
            ticking = false;
            return;
        }

        let current = sections[0].id;

        const trigger = window.innerHeight * 0.35;

        sections.forEach(section => {

            if (section.getBoundingClientRect().top <= trigger) {
                current = section.id;
            }

        });

        if (
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 10
        ) {
            current = 'encuesta';
        }

        bottomLinks.forEach(link => {

            const isActive = link.dataset.section === current;

            link.classList.toggle('active', isActive);

            if (isActive) {

                link.setAttribute(
                    'aria-current', 'location'
                );

            } else {

                link.removeAttribute('aria-current');

            }

        });

        ticking = false;

    }

    window.addEventListener('scroll', () => {

        if (!ticking) {

            ticking = true;
            requestAnimationFrame(updateNavigation);

        }

    }, { passive: true });

    window.addEventListener('resize', updateNavigation);

    updateNavigation();

    console.log('Doriloki V6 cargado correctamente.');

});
