/**
 * PSICO-IA: Autoevaluador Dinámico para Preguntas de Autoevaluación
 * Se inyecta dinámicamente en los cuestionarios de clase para permitir respuestas abiertas con feedback de IA.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Encontrar los elementos de pregunta en la página
    const questionItems = document.querySelectorAll('.question-list li');
    if (questionItems.length === 0) return;

    // 2. Inyectar estilos para el evaluador inline
    injectStyles();

    // 3. Modificar cada pregunta agregando el botón de evaluar con IA
    questionItems.forEach((li, index) => {
        const questionText = li.textContent.trim();

        // Contenedor del botón
        const btnContainer = document.createElement('div');
        btnContainer.className = 'ai-eval-btn-container';

        const evalBtn = document.createElement('button');
        evalBtn.className = 'ai-eval-toggle-btn';
        evalBtn.innerHTML = `<span>📝</span> Evaluar respuesta con IA`;
        evalBtn.type = 'button';

        btnContainer.appendChild(evalBtn);
        li.appendChild(btnContainer);

        // Crear la caja del formulario (oculta inicialmente)
        const formBox = document.createElement('div');
        formBox.className = 'ai-eval-form-box';
        formBox.style.display = 'none';

        formBox.innerHTML = `
            <p class="ai-eval-instruction">Escribe tu respuesta a esta pregunta para recibir retroalimentación pedagógica:</p>
            <textarea class="ai-eval-textarea" placeholder="Escribe aquí tu explicación con tus propias palabras..."></textarea>
            <div class="ai-eval-actions">
                <button type="button" class="ai-eval-btn-cancel">Cancelar</button>
                <button type="button" class="ai-eval-btn-submit">Enviar a la Cátedra IA</button>
            </div>
            <div class="ai-eval-feedback" style="display: none;"></div>
        `;

        li.appendChild(formBox);

        // Manejar el toggle del formulario
        evalBtn.onclick = () => {
            if (formBox.style.display === 'none') {
                formBox.style.display = 'block';
                evalBtn.innerHTML = `<span>✕</span> Cerrar evaluador`;
                evalBtn.classList.add('active');
                // Ajustar altura del iframe parent
                sendHeight();
            } else {
                formBox.style.display = 'none';
                evalBtn.innerHTML = `<span>📝</span> Evaluar respuesta con IA`;
                evalBtn.classList.remove('active');
                sendHeight();
            }
        };

        // Manejar cancelar
        formBox.querySelector('.ai-eval-btn-cancel').onclick = () => {
            formBox.style.display = 'none';
            evalBtn.innerHTML = `<span>📝</span> Evaluar respuesta con IA`;
            evalBtn.classList.remove('active');
            sendHeight();
        };

        // Manejar envío
        const submitBtn = formBox.querySelector('.ai-eval-btn-submit');
        const textarea = formBox.querySelector('.ai-eval-textarea');
        const feedbackDiv = formBox.querySelector('.ai-eval-feedback');

        submitBtn.onclick = () => {
            const studentAnswer = textarea.value.trim();
            if (!studentAnswer) {
                textarea.style.borderColor = '#ef4444';
                return;
            }
            textarea.style.borderColor = '#cbd5e1';

            // Mostrar estado cargando
            submitBtn.disabled = true;
            submitBtn.innerText = "Analizando conceptualmente...";
            feedbackDiv.style.display = 'block';
            feedbackDiv.className = 'ai-eval-feedback loading';
            feedbackDiv.innerHTML = `
                <div class="ai-eval-spinner"></div>
                <span>Evaluando fidelidad teórica del texto...</span>
            `;
            sendHeight();

            // Prompt del evaluador
            const evaluatorSystemPrompt = `
                Actúas como un Evaluador Pedagógico y Corrector de la cursada de Psicoanálisis (UFLO).
                El estudiante te presenta una respuesta abierta para la pregunta: "${questionText}".
                Tu objetivo es analizar si su respuesta es teóricamente correcta según la doctrina freudiana y la bibliografía del programa.

                Instrucciones específicas:
                1. Revisa errores comunes: por ejemplo, reducir el trauma a un golpe físico externo, confundir la abreacción con una simple descarga de ira, pensar el inconsciente como olvido biológico, o la resistencia como holgazanería.
                2. Sé claro, constructivo y conciso (máximo 2 párrafos).
                3. Indica qué textos del programa o clases específicas debe repasar si le falta precisar conceptos.
                4. Utiliza negritas para destacar los conceptos clave en tu feedback.
                Responde siempre en español.
            `;

            // Ejecutar llamada
            if (typeof PsicoAI !== 'undefined') {
                PsicoAI.callGemini(evaluatorSystemPrompt, studentAnswer)
                    .then(response => {
                        submitBtn.disabled = false;
                        submitBtn.innerText = "Enviar a la Cátedra IA";
                        feedbackDiv.className = 'ai-eval-feedback show';
                        feedbackDiv.innerHTML = formatFeedback(response);
                        sendHeight();
                    })
                    .catch(err => {
                        submitBtn.disabled = false;
                        submitBtn.innerText = "Enviar a la Cátedra IA";
                        feedbackDiv.className = 'ai-eval-feedback error';
                        const detail = err instanceof Error ? err.message : 'Error desconocido';
                        feedbackDiv.textContent = `⚠️ Error de evaluación: no pudimos contactar a la Cátedra IA. Detalle: ${detail}. Configura tu API Key en la pantalla de inicio o el Tutor IA.`;
                        sendHeight();
                    });
            } else {
                // Fallback si no está cargado ai-helper.js
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerText = "Enviar a la Cátedra IA";
                    feedbackDiv.className = 'ai-eval-feedback show';
                    feedbackDiv.textContent = `[Modo Simulación] Tu respuesta sobre "${studentAnswer.substring(0, 30)}..." fue evaluada de manera offline. Para recibir análisis conceptual en tiempo real, importa el helper de IA y configura una API Key.`;
                    sendHeight();
                }, 1000);
            }
        };
    });

    // Formatear negritas básicas del feedback
    function formatFeedback(text) {
        let html = text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        // Negrita
        html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

        // Salto de línea
        html = html.replace(/\n/g, '<br>');

        return html;
    }

    // Altura del iframe parent
    function sendHeight() {
        const height = document.body.scrollHeight;
        if (window.parent && window.parent !== window) {
            let targetOrigin = '*';
            try {
                if (document.referrer) targetOrigin = new URL(document.referrer).origin;
            } catch {
                // Mantener compatibilidad cuando el contenedor no informa origen.
            }
            window.parent.postMessage({ height: height }, targetOrigin);
        }
    }

    // Inyectar estilos CSS específicos para la interfaz inline
    function injectStyles() {
        const style = document.createElement('style');
        style.innerHTML = `
            .ai-eval-btn-container {
                margin-top: 0.5rem;
                margin-bottom: 0.5rem;
            }
            .ai-eval-toggle-btn {
                background: rgba(13, 148, 136, 0.06);
                border: 1px solid rgba(13, 148, 136, 0.12);
                color: var(--accent-color, #0d9488);
                font-family: inherit;
                font-size: 0.8rem;
                font-weight: 700;
                padding: 0.4rem 0.9rem;
                border-radius: 999px;
                cursor: pointer;
                transition: all 0.2s;
                display: inline-flex;
                align-items: center;
                gap: 6px;
            }
            .ai-eval-toggle-btn:hover {
                background: var(--accent-color, #0d9488);
                color: white;
                box-shadow: 0 4px 10px rgba(13, 148, 136, 0.15);
            }
            .ai-eval-toggle-btn.active {
                background: #64748b;
                border-color: #64748b;
                color: white;
            }
            .ai-eval-form-box {
                background: #f8fafc;
                border: 1px solid #e2e8f0;
                border-radius: 16px;
                padding: 1.25rem;
                margin-top: 0.75rem;
                margin-bottom: 1rem;
                animation: slideDown 0.3s ease;
            }
            .ai-eval-instruction {
                font-size: 0.85rem;
                color: #475569;
                font-weight: 600;
                margin-bottom: 0.5rem;
            }
            .ai-eval-textarea {
                width: 100%;
                height: 90px;
                padding: 0.75rem;
                border-radius: 12px;
                border: 1px solid #cbd5e1;
                font-family: inherit;
                font-size: 0.9rem;
                resize: vertical;
                outline: none;
                transition: border-color 0.2s;
            }
            .ai-eval-textarea:focus {
                border-color: var(--accent-color, #0d9488);
            }
            .ai-eval-actions {
                display: flex;
                justify-content: flex-end;
                gap: 0.5rem;
                margin-top: 0.75rem;
            }
            .ai-eval-btn-cancel {
                background: white;
                border: 1px solid #cbd5e1;
                color: #64748b;
                padding: 0.4rem 1rem;
                border-radius: 8px;
                font-size: 0.8rem;
                font-weight: 600;
                cursor: pointer;
            }
            .ai-eval-btn-cancel:hover {
                background: #f1f5f9;
            }
            .ai-eval-btn-submit {
                background: var(--primary-color, #1e293b);
                color: white;
                border: none;
                padding: 0.4rem 1.2rem;
                border-radius: 8px;
                font-size: 0.8rem;
                font-weight: 700;
                cursor: pointer;
                transition: background 0.2s;
            }
            .ai-eval-btn-submit:hover {
                background: var(--accent-color, #0d9488);
            }
            .ai-eval-feedback {
                margin-top: 1rem;
                padding: 1rem;
                border-radius: 12px;
                font-size: 0.9rem;
                line-height: 1.6;
            }
            .ai-eval-feedback.loading {
                background: #f1f5f9;
                color: #475569;
                display: flex;
                align-items: center;
                gap: 10px;
                font-weight: 600;
            }
            .ai-eval-feedback.show {
                background: #f0fdfa;
                border: 1px solid #dcfce7;
                color: #115e59;
                border-left: 4px solid var(--accent-color, #0d9488);
            }
            .ai-eval-feedback.error {
                background: #fef2f2;
                border: 1px solid #fee2e2;
                color: #991b1b;
            }
            .ai-eval-spinner {
                width: 16px;
                height: 16px;
                border: 2px solid #e2e8f0;
                border-top: 2px solid var(--accent-color, #0d9488);
                border-radius: 50%;
                animation: spin 0.8s linear infinite;
            }
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            @keyframes slideDown {
                from { opacity: 0; transform: translateY(-5px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }
});
