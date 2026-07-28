/**
 * PSICO-IA: Helper para integración de Gemini API
 * Gestiona el almacenamiento de API keys, el modal de configuración y las llamadas a la API.
 */

const PsicoAI = {
    storageKey: 'psico_campus_gemini_key',
    modelName: 'gemini-3.5-flash',

    // La clave vive sólo durante la pestaña actual y se elimina al cerrarla.
    getApiKey() {
        // Limpiar claves persistentes guardadas por versiones anteriores.
        localStorage.removeItem(this.storageKey);
        return sessionStorage.getItem(this.storageKey) || '';
    },

    setApiKey(key) {
        if (key) {
            sessionStorage.setItem(this.storageKey, key.trim());
        } else {
            sessionStorage.removeItem(this.storageKey);
        }
    },

    // Comprobar si hay clave
    hasKey() {
        return !!this.getApiKey();
    },

    // Mostrar el modal de configuración de la clave
    showConfigModal(onSuccess = null) {
        // Eliminar modal existente si lo hay
        const existing = document.getElementById('ai-config-modal');
        if (existing) existing.remove();

        // Crear la estructura del modal
        const modal = document.createElement('div');
        modal.id = 'ai-config-modal';
        modal.style = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(15, 23, 42, 0.4);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            font-family: 'Inter', sans-serif;
            padding: 1rem;
        `;

        const currentKey = this.getApiKey();

        modal.innerHTML = `
            <div style="
                background: white;
                border-radius: 28px;
                max-width: 500px;
                width: 100%;
                padding: 2.2rem;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
                border: 1px solid rgba(0, 0, 0, 0.05);
                transform: translateY(20px);
                transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
            " id="ai-modal-card" role="dialog" aria-modal="true" aria-labelledby="ai-modal-title">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h3 id="ai-modal-title" style="font-family: 'Outfit', sans-serif; font-size: 1.5rem; color: #1e293b; margin: 0;">Configuración de Psico-IA</h3>
                    <button id="ai-modal-close" type="button" aria-label="Cerrar configuración" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #64748b; line-height: 1;">&times;</button>
                </div>
                <p style="color: #64748b; font-size: 0.95rem; line-height: 1.6; margin-bottom: 0.75rem;">
                    Para interactuar libremente con las herramientas de IA, necesitas una <strong>Gemini API Key</strong> gratuita de Google.
                </p>
                <p style="color: #64748b; font-size: 0.82rem; line-height: 1.5; margin-bottom: 1.5rem;">
                    La clave se conserva sólo en esta pestaña. Al usar Gemini, tu consulta se envía a Google. No incluyas datos personales ni información clínica real.
                </p>
                <div style="background: #f8fafc; border-radius: 16px; padding: 1rem; margin-bottom: 1.5rem; border: 1px solid #e2e8f0;">
                    <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" style="color: #0d9488; font-weight: 700; text-decoration: none; display: flex; align-items: center; gap: 8px; font-size: 0.9rem;">
                        <span>🔑 Obtener API Key gratis en Google AI Studio</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </a>
                </div>
                <div style="margin-bottom: 1.5rem;">
                    <label for="ai-key-input" style="display: block; font-weight: 700; font-size: 0.85rem; text-transform: uppercase; color: #475569; margin-bottom: 0.5rem; letter-spacing: 0.5px;">Gemini API Key</label>
                    <input type="password" id="ai-key-input" placeholder="AIzaSy..." autocomplete="off" style="
                        width: 100%;
                        padding: 0.9rem 1.1rem;
                        border-radius: 12px;
                        border: 1px solid #cbd5e1;
                        font-family: monospace;
                        font-size: 0.95rem;
                        outline: none;
                        transition: border-color 0.2s;
                    ">
                </div>
                <div style="display: flex; gap: 0.75rem; justify-content: flex-end;">
                    <button id="ai-btn-sandbox" style="
                        background: #f1f5f9;
                        color: #475569;
                        border: none;
                        padding: 0.8rem 1.2rem;
                        border-radius: 12px;
                        font-weight: 600;
                        font-size: 0.9rem;
                        cursor: pointer;
                        transition: all 0.2s;
                    ">Probar Simulación</button>
                    <button id="ai-btn-save" style="
                        background: #0d9488;
                        color: white;
                        border: none;
                        padding: 0.8rem 1.5rem;
                        border-radius: 12px;
                        font-weight: 600;
                        font-size: 0.9rem;
                        cursor: pointer;
                        box-shadow: 0 4px 12px rgba(13, 148, 136, 0.2);
                        transition: all 0.2s;
                    ">Guardar Clave</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Forzar reflow para animación
        modal.offsetHeight;
        modal.style.opacity = '1';
        const card = document.getElementById('ai-modal-card');
        card.style.transform = 'translateY(0)';

        // Focus del input
        const input = document.getElementById('ai-key-input');
        input.value = currentKey;
        input.focus();

        const previousFocus = document.activeElement;
        const closeModal = () => {
            modal.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            modal.removeEventListener('keydown', handleKeydown);
            setTimeout(() => {
                modal.remove();
                if (previousFocus instanceof HTMLElement) previousFocus.focus();
            }, 300);
        };
        const handleKeydown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeModal();
            }
        };

        // Eventos
        document.getElementById('ai-modal-close').onclick = closeModal;
        modal.addEventListener('keydown', handleKeydown);
        modal.onclick = (e) => {
            if (e.target === modal) closeModal();
        };

        // Guardar
        document.getElementById('ai-btn-save').onclick = () => {
            const key = input.value.trim();
            if (key) {
                this.setApiKey(key);
                closeModal();
                if (onSuccess) onSuccess(key);
            } else {
                input.style.borderColor = '#ef4444';
                input.placeholder = 'Ingresa una clave válida';
            }
        };

        // Sandbox/Simulador
        document.getElementById('ai-btn-sandbox').onclick = () => {
            this.setApiKey(''); // Borrar clave para forzar sandbox
            closeModal();
            if (onSuccess) onSuccess('sandbox');
        };

        // Estilos hover
        const btnSave = document.getElementById('ai-btn-save');
        btnSave.onmouseenter = () => btnSave.style.opacity = '0.9';
        btnSave.onmouseleave = () => btnSave.style.opacity = '1';

        const btnSand = document.getElementById('ai-btn-sandbox');
        btnSand.onmouseenter = () => btnSand.style.background = '#e2e8f0';
        btnSand.onmouseleave = () => btnSand.style.background = '#f1f5f9';

        input.onfocus = () => input.style.borderColor = '#0d9488';
        input.onblur = () => input.style.borderColor = '#cbd5e1';
    },

    // Llamada central a Gemini
    async callGemini(systemInstruction, userMessage, history = []) {
        const apiKey = this.getApiKey();

        if (!apiKey) {
            // Retornar respuesta simulada si no hay clave
            return this.getMockResponse(systemInstruction, userMessage);
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.modelName}:generateContent`;

        // Formatear el historial y el mensaje actual según la estructura de Gemini
        const formattedContents = [];

        // Agregar historial
        history.forEach(msg => {
            formattedContents.push({
                role: msg.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: msg.content }]
            });
        });

        // Agregar mensaje actual
        formattedContents.push({
            role: 'user',
            parts: [{ text: userMessage }]
        });

        const requestBody = {
            contents: formattedContents,
            systemInstruction: {
                parts: [{ text: systemInstruction }]
            },
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 1500
            }
        };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': apiKey
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                console.error("Error Gemini API:", errorData);
                throw new Error(errorData.error?.message || `Error del servidor (${response.status})`);
            }

            const data = await response.json();
            const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (!textResponse) {
                throw new Error("No se recibió respuesta del modelo.");
            }

            return textResponse;
        } catch (error) {
            console.error("Error al conectar con Gemini:", error);
            throw error;
        }
    },

    // Generador de respuestas simuladas de alta fidelidad para el modo sandbox
    getMockResponse(systemInstruction, userMessage) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const text = userMessage.toLowerCase();
                let response = "";

                // Si es el Tutor (El Diván de Freud)
                if (systemInstruction.includes("Tutor") || systemInstruction.includes("didáctico")) {
                    if (text.includes("hipnosis") || text.includes("catartico") || text.includes("catarsis")) {
                        response = `**[MODO SIMULACIÓN]**\n\nExcelente pregunta. El pasaje del **método catártico** (que Freud desarrolla con Breuer en el caso Anna O.) al psicoanálisis propiamente dicho se fundamenta en un choque con los límites clínicos:\n\n1. **Dependencia de la hipnosis:** No todos los pacientes eran hipnotizables de manera profunda.\n2. **Carácter transitorio de la cura:** El síntoma solía reaparecer o ser sustituido por otro una vez que se rompía el lazo de sugestión con el médico.\n3. **La resistencia:** Freud descubre que el olvido y el bloqueo del recuerdo no son simples fallas de memoria, sino un acto activo de **defensa** del Yo contra representaciones inconciliables.\n\nEsto lleva a Freud a abandonar la hipnosis en favor de la **asociación libre** (operando *per via di levare*, quitando la piedra como en la escultura) para interrogar directamente la defensa.`;
                    } else if (text.includes("trauma")) {
                        response = `**[MODO SIMULACIÓN]**\n\nEl concepto de **trauma psíquico** en psicoanálisis no se reduce a un golpe físico o a un suceso externo espantoso. Se define bajo dos coordenadas esenciales:\n\n* **Factor Económico:** Una magnitud de excitación (afecto) tan intensa que desborda la capacidad de tolerancia y tramitación del aparato psíquico.\n* **Afecto estrangulado:** Si el sujeto no puede abreaccionar (descargar o tramitar mediante la palabra) ese afecto, el recuerdo queda ligado a la intensidad patógena y se convierte en síntoma.\n\nPor eso Freud afirma que *"el histérico padece por la mayor parte de reminiscencias"*: padece por recuerdos que no han podido ser olvidados ni tramitados adecuadamente.`;
                    } else if (text.includes("diferencia") && (text.includes("defensa") || text.includes("represion"))) {
                        response = `**[MODO SIMULACIÓN]**\n\nEs fundamental diferenciar estos términos:\n\n* **La Defensa (1894):** Es el concepto general y primario. Designa la operación activa del Yo frente a toda representación que resulte incompatible con la conciencia.\n* **La Represión (1915):** Es un tipo o destino particular de la defensa. Consiste en la operación de expulsar la representación de la conciencia y mantenerla en el inconsciente. \n\nEn la prehistoria de la teoría (Clase 3), Freud usa "defensa" para explicar cómo el afecto se divorcia de la idea inconciliable (produciendo conversión en la histeria o enlace falso en las obsesiones). Más tarde, la "represión" se vuelve el pilar de la Primera Tópica.`;
                    } else {
                        response = `**[MODO SIMULACIÓN]**\n\n¡Hola! Estoy operando en **Modo Simulación (Offline)**.\n\nComo tutor de Psicoanálisis, puedo decirte que tu pregunta sobre *"${userMessage}"* toca los ejes dinámicos del aparato psíquico. Para obtener una respuesta personalizada y profunda en tiempo real sobre la bibliografía (Tallaferro, Freud, etc.), por favor **agrega tu Gemini API Key** haciendo clic en el engranaje de configuración en la esquina superior.\n\nMientras tanto, puedes consultarme sobre:\n* El abandono de la hipnosis.\n* Qué es el trauma y la abreacción.\n* La diferencia entre defensa y represión.`;
                    }
                }
                // Si es el simulador clínico (Paciente)
                else if (systemInstruction.includes("paciente") || systemInstruction.includes("Anna O") || systemInstruction.includes("Dora")) {
                    if (systemInstruction.includes("Anna O")) {
                        if (text.includes("hola") || text.includes("buenos")) {
                            response = "(Con la mirada perdida, en su media lengua alemana e inglesa) ... ¿Quién es usted? A veces me siento como si mis palabras se congelaran en la garganta... me duele el cuello y no puedo mover el brazo derecho... es como si no fuera mío...";
                        } else if (text.includes("padre") || text.includes("enfermedad") || text.includes("cuidar")) {
                            response = "(Se estremece ligeramente y sus ojos se humedecen) ... Mi querido papá... yo solía sentarme junto a su cama por las noches. El aire era tan espeso, y el reloj hacía un ruido insoportable... Recuerdo que una noche quise mirar la hora, pero mis ojos se nublaron y vi una serpiente negra que salía de la pared para morderlo... Quise espantarla, pero mi brazo derecho estaba paralizado... cuando miré mis dedos, se habían convertido en pequeñas serpientes con calaveras...";
                        } else if (text.includes("agua" || text.includes("beber") || text.includes("perro"))) {
                            response = "¡Oh! (Muestra una expresión de asco y rechazo absoluto) ... No me hable de beber. Ese líquido... Recuerdo ver a esa dama de compañía inglesa, dejando que su pequeño y sucio perro bebiera directamente de un vaso... ¡Qué asco! No le dije nada por educación, pero sentí un nudo terrible en la garganta... (De repente suspira profundamente y mira a su alrededor) ... Oh, doctor Breuer, ¿me daría un poco de agua? Siento que el nudo en mi garganta ha desaparecido...";
                        } else {
                            response = "(Habla de forma confusa, saltando del alemán al inglés) ... A veces el tiempo se detiene, doctor. Siento que vivo en dos realidades distintas, una de día donde intento ser buena, y otra de noche llena de sombras y fantasías... ¿Por qué me hace hablar tanto? Es como si estuviéramos deshollinando una chimenea... *chimney-sweeping*... pero alivia...";
                        }
                    } else {
                        response = "[Paciente Virtual] Siento malestar y fatiga. Mis síntomas parecen no tener explicación médica. ¿Qué desea saber sobre mi historia?";
                    }
                }
                // Si es el supervisor
                else if (systemInstruction.includes("supervisor") || systemInstruction.includes("evaluar")) {
                    response = `**[MODO SIMULACIÓN - DEVOLUCIÓN DEL SUPERVISOR CLÍNICO]**\n\nHas finalizado la sesión. Como supervisor clínico de tu cursada, aquí tienes mi análisis del encuentro:\n\n* **Escucha Analítica:** Demostraste una buena aproximación al intentar explorar el nexo simbólico del síntoma (la parálisis del brazo y el asco al agua) en lugar de sugerir causas orgánicas directas. ¡Buen trabajo al no juzgar!\n* **Manejo de la Transferencia:** El paciente reaccionó positivamente a tu escucha, facilitando lo que Anna O. llamaba la "cura por la palabra" (*talking cure*).\n* **Sugerencia Teórica:** En tus próximas entrevistas, intenta profundizar más en la **escisión de la conciencia** y en el papel del **trauma nocturno** junto a la cama del padre. Recuerda que la parálisis del brazo surge como un monumento mnémico de un afecto sofocado por el Yo (defensa).\n\n**Calificación pedagógica sugerida:** Excelente aproximación clínica.`;
                } else {
                    response = `[Modo Simulación] Respuesta genérica para la consulta de Psico-IA. Agrega una API key válida para habilitar respuestas dinámicas ilimitadas.`;
                }

                resolve(response);
            }, 800);
        });
    }
};
