import { evaluateLead } from './services/leadService.js';

document.getElementById('leadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const box = document.getElementById('responseBox');
    box.style.display = 'block';
    box.className = '';
    box.style.background = '#090D16';
    box.style.color = '#38BDF8';
    box.textContent = 'Analizando tu requerimiento con el Agente IA de DEVAL...';

    const payload = {
        clientName: document.getElementById('clientName').value,
        companyName: document.getElementById('companyName').value,
        email: document.getElementById('email').value,
        serviceType: document.getElementById('serviceType').value,
        description: document.getElementById('description').value
    };

    try {
        const result = await evaluateLead(payload);
        const lead = result.datos || result;
        const aiText = result.analisisIA || 'Requerimiento registrado en nuestro sistema.';

        box.className = 'success';
        box.innerHTML = `<strong>¡Evaluación completada, ${lead.clientName}!</strong><br>
            <p style="margin: 10px 0; color: #F8FAFC;">${aiText}</p>
            <small>Prioridad: <b>${lead.priority}</b> | Estimado base: <b>$${lead.estimatedBudgetUsd} USD</b> | ID #${lead.id}</small>`;
        e.target.reset();
    } catch (err) {
        box.className = 'error';
        box.textContent = 'Error de conexión. Verifica que n8n esté en modo Execute y Java esté encendido.';
    }
});
