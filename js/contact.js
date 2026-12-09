/**
 * Contact JS - 08 Veterinaria Template
 */

document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

function initContactForm() {
    const form = document.getElementById('contact-form');
    const config = window.siteConfig;

    if (!form || !config) return;

    const dateInput = document.getElementById('preferred-date');
    if (dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
    }

    const status = document.getElementById('form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalButton = submitBtn.innerHTML;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const name = formData.get('name');
        const pet = formData.get('pet');
        const petType = formData.get('petType');
        const date = formData.get('date');
        const userMessage = formData.get('message');

        const intro = config.messages.order || 'Hola, deseo agendar una cita.';
        const message = [
            intro,
            '',
            '*Solicitud de Cita Veterinaria:*',
            `- Dueño: ${name}`,
            `- Mascota: ${pet}`,
            petType ? `- Tipo: ${petType}` : null,
            date ? `- Fecha preferida: ${formatDate(date)}` : null,
            `- Motivo/Consulta: ${userMessage}`
        ].filter(Boolean).join('\n');

        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;

        if (typeof trackEvent === 'function') {
            trackEvent('appointment_submit', { pet_type: petType || 'no_especificado' });
        }

        submitBtn.innerHTML = 'Abriendo WhatsApp…';
        submitBtn.disabled = true;
        if (status) status.textContent = 'Abriendo WhatsApp con tu solicitud…';

        setTimeout(() => {
            window.open(url, '_blank');
            submitBtn.innerHTML = originalButton;
            submitBtn.disabled = false;
            form.reset();
            if (status) {
                status.textContent = 'Solicitud preparada. Envía el mensaje en WhatsApp para confirmar tu cita.';
            }
        }, 600);
    });
}

function formatDate(value) {
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString('es-PE', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}
