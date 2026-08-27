/**
 * ==========================================================================
 * lorenzette.js - Scripts Essenciais e Configuração de Frontend
 * ==========================================================================
 */

// 1. Configuração do Tailwind CSS
// Definimos o objeto do Tailwind globalmente ANTES que a biblioteca seja carregada via CDN.
window.tailwind = window.tailwind || {};
window.tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#715b31",
                "on-primary": "#ffffff",
                "primary-container": "#b89d6d",
                "on-primary-container": "#47340e",
                "primary-fixed": "#fddea9",
                "primary-fixed-dim": "#e0c390",
                "on-primary-fixed": "#271900",
                "on-primary-fixed-variant": "#58441c",
                "secondary": "#5f5e5b",
                "on-secondary": "#ffffff",
                "secondary-container": "#e5e2dd",
                "on-secondary-container": "#656461",
                "secondary-fixed": "#e5e2dd",
                "secondary-fixed-dim": "#c9c6c2",
                "on-secondary-fixed": "#1c1c19",
                "on-secondary-fixed-variant": "#474743",
                "tertiary": "#665d4e",
                "on-tertiary": "#ffffff",
                "tertiary-container": "#aa9f8d",
                "on-tertiary-container": "#3d3629",
                "tertiary-fixed": "#ede1cd",
                "tertiary-fixed-dim": "#d1c5b2",
                "on-tertiary-fixed": "#211b0f",
                "on-tertiary-fixed-variant": "#4d4638",
                "background": "#fcf9f8",
                "on-background": "#1c1b1b",
                "surface": "#fcf9f8",
                "on-surface": "#1c1b1b",
                "surface-variant": "#e5e2e1",
                "on-surface-variant": "#4d463b",
                "outline": "#7e7669",
                "outline-variant": "#d0c5b7",
                "error": "#ba1a1a",
                "on-error": "#ffffff",
                "error-container": "#ffdad6",
                "on-error-container": "#93000a",
                "surface-container-lowest": "#ffffff",
                "surface-container-low": "#f6f3f2",
                "surface-container": "#f0eded",
                "surface-container-high": "#eae7e7",
                "surface-container-highest": "#e5e2e1",
                "surface-bright": "#fcf9f8",
                "surface-dim": "#dcd9d9",
                "surface-tint": "#715b31",
                "inverse-surface": "#313030",
                "inverse-on-surface": "#f3f0ef",
                "inverse-primary": "#e0c390",
            },
            borderRadius: {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
            },
            spacing: {
                "container-max": "1280px",
                "margin-desktop": "80px",
                "margin-mobile": "20px",
                "unit": "8px",
                "gutter": "24px",
                "section-padding": "120px"
            },
            fontFamily: {
                "headline-lg": ["Playfair Display"],
                "button-text": ["Manrope"],
                "body-md": ["Manrope"],
                "label-caps": ["Manrope"],
                "display-lg": ["Playfair Display"],
                "body-lg": ["Manrope"],
                "headline-lg-mobile": ["Playfair Display"],
                "headline-md": ["Playfair Display"]
            },
            fontSize: {
                "headline-lg": ["48px", { lineHeight: "56px", fontWeight: "500" }],
                "button-text": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "500" }],
                "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
                "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0.15em", fontWeight: "600" }],
                "display-lg": ["64px", { lineHeight: "72px", letterSpacing: "-0.02em", fontWeight: "500" }],
                "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
                "headline-lg-mobile": ["32px", { lineHeight: "40px", fontWeight: "500" }],
                "headline-md": ["32px", { lineHeight: "40px", fontWeight: "400" }]
            }
        }
    }
};

// 2. Interatividades e Lógica de UI (Escalabilidade)
document.addEventListener('DOMContentLoaded', () => {
    
    console.log("Sistema Dra. Sofia Lorenzette iniciado com sucesso.");

    /**
     * Espaço reservado para lógicas futuras:
     * 
     * Exemplo: Rastreamento de cliques no botão de WhatsApp para o Google Analytics
     * document.querySelectorAll('a[href*="whatsapp"]').forEach(btn => {
     *     btn.addEventListener('click', () => {
     *         gtag('event', 'click_whatsapp', { 'event_category': 'Contato' });
     *     });
     * });
     * 
     * Exemplo: Interceptador de formulários
     * Exemplo: Máscara dinâmica de telefone
     * Exemplo: Animações on-scroll com IntersectionObserver
     */

});