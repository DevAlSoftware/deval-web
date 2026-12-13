import { evaluateLead } from './services/leadService.js';
document.getElementById('leadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const box = document.getElementById('responseBox');
    box.style.display = 'block';
    box.className = '';
    box.style.background = '#090D16';
    box.style.color = '#38BDF8';
    box.textContent = 'Conectando con el motor DEVAL...';
    const payload = {
        clientName: document.getElementById('clientName').value,
        companyName: document.getElementById('companyName').value,
        email: document.getElementById('email').value,
        serviceType: document.getElementById('serviceType').value,
        description: document.getElementById('description').value
    };
    try {
        const lead = await evaluateLead(payload);
        box.className = 'success';
        box.innerHTML = `<strong>¡Listo, ${lead.clientName}!</strong><br>Prioridad: <b>${lead.priority}</b> | Estimado: <b>$${lead.estimatedBudgetUsd} USD</b> (ID #${lead.id})`;
        e.target.reset();
    } catch (err) {
        box.className = 'error';
        box.textContent = 'Error de conexión. Verifica que n8n esté escuchando y Java esté encendido.';
    }
});
