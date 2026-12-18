// Paul Piotrowski — portfolio ("Arcade Lite" redesign).
// Data (projects, translations) first, then behaviour. No build step.

// Project categories, in the order the tabs show them.
const CATEGORIES = ['hackathon', 'personal', 'community', 'class'];

// Each project:
//   id, category ("hackathon" | "personal" | "community" | "class"), year,
//   event?    where it was built (string, or { en, es, pt })
//   award?    placement shown in the yellow badge, { en, es, pt }; prize? the track or prize, { en, es, pt }
//   image?    16:9 screenshot in assets/thumbs/ (omit for the dot-grid blank state)
//   title, summary (one sentence, <= 120 chars), description (long version, kept for a details view): { en, es, pt }
//   tags      the first three are shown
//   links     [{ kind: "demo" | "code" | "devpost" | "pr" | "repo", url }]
// Within a category: placed projects first, then newest.
const projects = [
    {
        id: "resume-fit",
        category: "hackathon",
        year: "2026",
        event: "305 SummerCodex",
        award: {
            en: "1st place",
            es: "1.er lugar",
            pt: "1º lugar"
        },
        prize: {
            en: "Opportunity & Access track, solo",
            es: "Track Opportunity & Access, en solitario",
            pt: "Trilha Opportunity & Access, solo"
        },
        image: "assets/thumbs/resume-fit.png",
        title: {
            en: "ResumeFit",
            es: "ResumeFit",
            pt: "ResumeFit"
        },
        summary: {
            en: "Resume health check that ranks you against hundreds of real SWE internships, then tailors your resume to one.",
            es: "Revisión de CV con IA que te compara con cientos de pasantías SWE reales y adapta tu CV a la que elijas.",
            pt: "Check-up de currículo com IA que te compara com centenas de estágios SWE reais e adapta seu currículo à vaga escolhida."
        },
        description: {
            en: "1st place (solo) at 305 SummerCodex — Opportunity & Access track. AI resume health check + ranked matching against hundreds of real SWE internships + listing-specific tailoring with Gemma via OpenRouter. Upload a PDF, get evidence-backed fit scores, and download a tailored resume.",
            es: "1er lugar (solo) en 305 SummerCodex — track Opportunity & Access. Chequeo de salud del CV con IA + ranking contra cientos de pasantías SWE reales + adaptación a ofertas con Gemma vía OpenRouter. Sube un PDF, obtén scores con evidencia y descarga un CV adaptado.",
            pt: "1º lugar (solo) no 305 SummerCodex — trilha Opportunity & Access. Check de saúde do currículo com IA + ranking contra centenas de estágios SWE reais + adaptação a vagas com Gemma via OpenRouter. Envie um PDF, receba scores com evidência e baixe um currículo sob medida."
        },
        tags: ["Next.js", "TypeScript", "Gemma", "OpenRouter", "Tailwind"],
        links: [
            { kind: "demo", url: "https://resume-fit-project.vercel.app" },
            { kind: "code", url: "https://github.com/PaulPio/ResumeFit" }
        ]
    },
    {
        id: "utilities",
        category: "hackathon",
        year: "2026",
        event: "ShellHacks",
        award: {
            en: "2nd place",
            es: "2.º lugar",
            pt: "2º lugar"
        },
        prize: {
            en: "Gridlock Challenge",
            es: "Gridlock Challenge",
            pt: "Gridlock Challenge"
        },
        image: "assets/thumbs/utilities.png",
        title: {
            en: "UtiliTies",
            es: "UtiliTies",
            pt: "UtiliTies"
        },
        summary: {
            en: "Maps 250+ utility projects across the region and runs a multi-agent Gemini pipeline to spot cost-saving cooperation.",
            es: "Mapea 250+ proyectos de servicios públicos en la región y usa un pipeline multiagente con Gemini para detectar ahorros por cooperación.",
            pt: "Mapeia 250+ projetos de utilidades na região e usa um pipeline multiagente com Gemini para encontrar economias por cooperação."
        },
        description: {
            en: "2nd place in the Gridlock Challenge at ShellHacks 2026 — Florida's largest hackathon, 1,400+ attendees. Maps 250+ real utility projects across the region and runs a multi-agent Gemini + Jev pipeline that surfaces cost-saving and cooperation opportunities between utilities.",
            es: "2do lugar en el Gridlock Challenge de ShellHacks 2026 — el hackathon más grande de Florida, con 1,400+ asistentes. Mapea 250+ proyectos reales de servicios públicos y corre un pipeline multiagente con Gemini y Jev que detecta oportunidades de ahorro y cooperación entre empresas.",
            pt: "2º lugar no Gridlock Challenge do ShellHacks 2026 — o maior hackathon da Flórida, com 1.400+ participantes. Mapeia 250+ projetos reais de utilidades e roda um pipeline multiagente com Gemini e Jev que identifica oportunidades de economia e cooperação entre concessionárias."
        },
        tags: ["Python", "FastAPI", "Gemini", "Jev", "Next.js", "PostgreSQL", "MapLibre"],
        links: [
            { kind: "code", url: "https://github.com/AlexWS12/shellhacks26" }
        ]
    },
    {
        id: "alfred",
        category: "hackathon",
        year: "2026",
        event: "MelHack",
        award: {
            en: "3rd place",
            es: "3.er lugar",
            pt: "3º lugar"
        },
        image: "assets/thumbs/alfred.jpg",
        title: {
            en: "Alfred",
            es: "Alfred",
            pt: "Alfred"
        },
        summary: {
            en: "Voice assistant on an ESP32 speaker and LCD: a Gemini agent that reads your notes, email and Notion and answers aloud.",
            es: "Asistente de voz en un parlante ESP32 con LCD: un agente con Gemini que lee tus notas, correo y Notion y responde en voz alta.",
            pt: "Assistente de voz em um alto-falante ESP32 com LCD: um agente com Gemini que lê suas notas, e-mail e Notion e responde em voz alta."
        },
        description: {
            en: "3rd place at MelHack 2026, built with Mel, the agentic terminal. Say \"Alfred\" and ask: a Python hub transcribes the request, a Gemini agent calls tools for notes, a daily brief, email, Notion and web search, and confirms before it sends anything. The answer plays through an ESP32 speaker while an Arduino UNO Q LCD shows a headline, and a browser dashboard shows every step.",
            es: "3.er lugar en MelHack 2026, hecho con Mel, la terminal agéntica. Di \"Alfred\" y pregunta: un hub en Python transcribe la petición, un agente con Gemini usa herramientas de notas, resumen diario, correo, Notion y búsqueda web, y confirma antes de enviar algo. La respuesta suena en un parlante ESP32 mientras un LCD en un Arduino UNO Q muestra un titular, y un dashboard web muestra cada paso.",
            pt: "3º lugar no MelHack 2026, feito com o Mel, o terminal agêntico. Diga \"Alfred\" e pergunte: um hub em Python transcreve o pedido, um agente com Gemini usa ferramentas de notas, resumo diário, e-mail, Notion e busca na web, e confirma antes de enviar algo. A resposta toca em um alto-falante ESP32 enquanto um LCD em um Arduino UNO Q mostra um título, e um dashboard no navegador mostra cada etapa."
        },
        tags: ["Python", "Gemini", "ESP32", "Arduino UNO Q", "WebSockets"],
        links: [
            { kind: "code", url: "https://github.com/PaulPio/MelHack2026" }
        ]
    },
    {
        id: "sortarm",
        category: "hackathon",
        year: "2026",
        event: "SharkByte",
        award: {
            en: "MLH winner",
            es: "Ganador MLH",
            pt: "Vencedor MLH"
        },
        prize: {
            en: "Best Use of Tiger Data",
            es: "Best Use of Tiger Data",
            pt: "Best Use of Tiger Data"
        },
        image: "assets/thumbs/sortarm.jpg",
        title: {
            en: "SortArm",
            es: "SortArm",
            pt: "SortArm"
        },
        summary: {
            en: "3D-printed robot arm that sorts waste with Gemini vision. I wrote its controller, including a race-proof STOP.",
            es: "Brazo robótico impreso en 3D que clasifica residuos con la visión de Gemini. Escribí su controlador, con un STOP a prueba de carreras.",
            pt: "Braço robótico impresso em 3D que separa resíduos com a visão do Gemini. Escrevi seu controlador, com um STOP à prova de corridas."
        },
        description: {
            en: "Winner of MLH Best Use of Tiger Data at SharkByte 2026. Built with a 4-person team: a 3D-printed SO-101 robot arm that sorts waste with Gemini vision and logs every sort to Tiger Data (PostgreSQL). I wrote the arm controller's HOME, SORT and STOP commands — with a race-proof STOP and a gripper that holds carried items — and opened it to the public through Tailscale Funnel, so anyone can watch the arm and press STOP from a link.",
            es: "Ganador de MLH Best Use of Tiger Data en SharkByte 2026. Hecho en un equipo de 4: un brazo robótico SO-101 impreso en 3D que clasifica residuos con la visión de Gemini y registra cada clasificación en Tiger Data (PostgreSQL). Escribí los comandos HOME, SORT y STOP del controlador del brazo — con un STOP a prueba de condiciones de carrera y una pinza que sostiene lo que carga — y lo abrí al público con Tailscale Funnel, para que cualquiera vea el brazo y presione STOP desde un link.",
            pt: "Vencedor do MLH Best Use of Tiger Data no SharkByte 2026. Feito em uma equipe de 4: um braço robótico SO-101 impresso em 3D que separa resíduos com a visão do Gemini e registra cada separação no Tiger Data (PostgreSQL). Escrevi os comandos HOME, SORT e STOP do controlador do braço — com um STOP à prova de condições de corrida e uma garra que segura o que carrega — e o abri ao público com o Tailscale Funnel, para que qualquer pessoa veja o braço e aperte STOP a partir de um link."
        },
        tags: ["Python", "LeRobot", "SO-101", "Gemini", "Tiger Data", "Tailscale", "Auth0"],
        links: [
            { kind: "devpost", url: "https://devpost.com/software/sortarm" },
            { kind: "code", url: "https://github.com/abhiwasabi/SortArm" }
        ]
    },
    {
        id: "crew-context-monitor",
        category: "hackathon",
        year: "2026",
        event: "NASA Space Apps",
        image: "assets/thumbs/crew-context-monitor.jpg",
        title: {
            en: "Crew Context Monitor",
            es: "Crew Context Monitor",
            pt: "Crew Context Monitor"
        },
        summary: {
            en: "Decision-support dashboard for space crews: wearable and cabin sensors, a mission scenario simulator and a live flight deck.",
            es: "Dashboard de apoyo a decisiones para tripulaciones espaciales: sensores de cabina y wearables, simulador de escenarios y cabina de mando en vivo.",
            pt: "Dashboard de apoio à decisão para tripulações espaciais: sensores de cabine e wearables, simulador de cenários e painel de voo ao vivo."
        },
        description: {
            en: "Built for the NASA Space Apps Challenge 2026. A decision-support prototype, not a medical device, that watches crew health and cabin conditions: an ESP32 wearable and cabin nodes publish over MQTT through a Raspberry Pi gateway, a simulator replays mission scenarios such as a CO2 scrubber failure or a solar particle event, and a React flight-deck dashboard (also an Electron desktop app) compares each reading with the crew member's own baseline.",
            es: "Hecho para el NASA Space Apps Challenge 2026. Un prototipo de apoyo a decisiones, no un dispositivo médico, que vigila la salud de la tripulación y la cabina: un wearable ESP32 y nodos de cabina publican por MQTT a través de un gateway Raspberry Pi, un simulador reproduce escenarios como una falla del depurador de CO2 o un evento de partículas solares, y un dashboard React (también app de escritorio con Electron) compara cada lectura con la línea base de cada tripulante.",
            pt: "Feito para o NASA Space Apps Challenge 2026. Um protótipo de apoio à decisão, não um dispositivo médico, que monitora a saúde da tripulação e a cabine: um wearable ESP32 e nós de cabine publicam via MQTT por um gateway Raspberry Pi, um simulador reproduz cenários como uma falha do purificador de CO2 ou um evento de partículas solares, e um dashboard React (também app desktop com Electron) compara cada leitura com a linha de base de cada tripulante."
        },
        tags: ["Python", "React", "MQTT", "ESP32", "Electron", "TypeScript"],
        links: [
            { kind: "demo", url: "https://interestellar-panthers-2026.vercel.app" },
            { kind: "code", url: "https://github.com/PaulPio/InterestellarPanthers2026" }
        ]
    },
    {
        id: "handoff",
        category: "hackathon",
        year: "2026",
        event: "KnightHacks IX",
        image: "assets/thumbs/handoff.png",
        title: {
            en: "Handoff",
            es: "Handoff",
            pt: "Handoff"
        },
        summary: {
            en: "Control studio for a six-servo robotic glove. I built the chat, voice and Gemini Live features.",
            es: "Estudio de control para un guante robótico de seis servos. Construí las funciones de chat, voz y Gemini Live.",
            pt: "Estúdio de controle para uma luva robótica de seis servos. Construí as funções de chat, voz e Gemini Live."
        },
        description: {
            en: "Built for KnightHacks IX (UCF) with a 4-person team — a control studio for a six-servo robotic smart glove. I built the AI features: a chat + voice assistant that turns requests like “make a peace sign” into confirm-before-move gestures, and Gemini Live real-time voice + camera sessions that mirror your hand. Deployed the FastAPI backend on Railway and the React frontend on Vercel.",
            es: "Desarrollado para KnightHacks IX (UCF) en un equipo de 4 — un estudio de control para un guante robótico inteligente de seis servos. Construí las funciones de IA: un asistente de chat + voz que convierte pedidos como “haz el signo de paz” en gestos que se confirman antes de moverse, y sesiones en tiempo real con Gemini Live (voz + cámara) que imitan tu mano. Desplegué el backend FastAPI en Railway y el frontend React en Vercel.",
            pt: "Desenvolvido para o KnightHacks IX (UCF) em uma equipe de 4 — um estúdio de controle para uma luva robótica inteligente de seis servos. Construí as funções de IA: um assistente de chat + voz que transforma pedidos como “faça o sinal de paz” em gestos confirmados antes de mover, e sessões em tempo real com Gemini Live (voz + câmera) que imitam sua mão. Fiz o deploy do backend FastAPI no Railway e do frontend React no Vercel."
        },
        tags: ["Python", "FastAPI", "React", "TypeScript", "Gemini Live", "Railway", "Vercel"],
        links: [
            { kind: "demo", url: "https://givemeahand.fit" },
            { kind: "code", url: "https://github.com/yusufdirdis/handoff---SmartGlove" }
        ]
    },
    {
        id: "freefall",
        category: "hackathon",
        year: "2026",
        event: {
            en: "Sunjam game jam",
            es: "Game jam Sunjam",
            pt: "Game jam Sunjam"
        },
        image: "assets/thumbs/freefall.png",
        title: {
            en: "FreeFall",
            es: "FreeFall",
            pt: "FreeFall"
        },
        summary: {
            en: "Endless falling game: the desktop hosts, and your phone's tilt steers it over WebRTC.",
            es: "Juego de caída infinita: la computadora es el host y la inclinación de tu teléfono lo controla por WebRTC.",
            pt: "Jogo de queda infinita: o computador é o host e a inclinação do seu celular controla tudo via WebRTC."
        },
        description: {
            en: "Geometry Dash–styled endless falling game for Sunjam. Desktop host + phone tilt controller over QR/WebRTC (PeerJS), synthesized WebAudio, depth and gem scoring — you only fall faster.",
            es: "Juego endless de caída estilo Geometry Dash para Sunjam. Host en desktop + control por inclinación del teléfono vía QR/WebRTC (PeerJS), audio sintetizado y puntuación por profundidad.",
            pt: "Jogo endless de queda estilo Geometry Dash para o Sunjam. Host no desktop + controle por inclinação do celular via QR/WebRTC (PeerJS), áudio sintetizado e pontuação por profundidade."
        },
        tags: ["Phaser", "PeerJS", "WebRTC", "WebAudio", "Vite"],
        links: [
            { kind: "demo", url: "https://frefall.vercel.app" },
            { kind: "code", url: "https://github.com/PaulPio/Frefall" }
        ]
    },
    {
        id: "finance-flow",
        category: "hackathon",
        year: "2026",
        event: "SwampHacks",
        image: "assets/thumbs/finance-flow.png",
        title: {
            en: "FinanceFlow",
            es: "FinanceFlow",
            pt: "FinanceFlow"
        },
        summary: {
            en: "Personal finance dashboard with an AI advisor chatbot and interactive charts.",
            es: "Panel de finanzas personales con un chatbot asesor de IA y gráficos interactivos.",
            pt: "Painel de finanças pessoais com um chatbot consultor de IA e gráficos interativos."
        },
        description: {
            en: "Full-stack personal finance dashboard with AI advisor chatbot, interactive charts, and secure authentication.",
            es: "Panel de finanzas personales full-stack con chatbot asesor de IA, gráficos interactivos y autenticación segura.",
            pt: "Painel financeiro pessoal full-stack com chatbot consultor de IA, gráficos interativos e autenticação segura."
        },
        tags: ["React", "Node", "MongoDB", "Gemini AI"],
        links: [
            { kind: "demo", url: "https://finance-flow-lac.vercel.app" },
            { kind: "code", url: "https://github.com/PaulPio/financeFlow" }
        ]
    },
    {
        id: "gradtrack",
        category: "hackathon",
        year: "2025",
        event: "SharkByte",
        image: "assets/thumbs/gradtrack.png",
        title: {
            en: "GradTrack AI Agent",
            es: "Agente de IA GradTrack",
            pt: "Agente de IA GradTrack"
        },
        summary: {
            en: "Plan and visualize academic pathways and transfer options from real course and university data.",
            es: "Planifica y visualiza rutas académicas y opciones de transferencia con datos reales de cursos y universidades.",
            pt: "Planeje e visualize caminhos acadêmicos e opções de transferência com dados reais de cursos e universidades."
        },
        description: {
            en: "AI-powered web app to help students explore, plan, and visualize academic pathways and transfer options using real course and university data.",
            es: "Aplicación web impulsada por IA para ayudar a los estudiantes a explorar, planificar y visualizar rutas académicas y opciones de transferencia.",
            pt: "Aplicação web baseada em IA para ajudar estudantes a explorar, planejar e visualizar caminhos acadêmicos e opções de transferência."
        },
        tags: ["TypeScript", "React", "Gemini API", "Tailwind CSS"],
        links: [
            { kind: "demo", url: "https://mdcgradtrack.netlify.app/" },
            { kind: "code", url: "https://github.com/PaulPio/GradTrack/tree/AIAgent" }
        ]
    },
    {
        id: "senior-helper",
        category: "hackathon",
        year: "2025",
        event: "ShellHacks",
        image: "assets/thumbs/senior-helper.png",
        title: {
            en: "Senior Helper",
            es: "Senior Helper",
            pt: "Senior Helper"
        },
        summary: {
            en: "Led a team of 3 to build a conversational AI agent for seniors, with emergency alerts, in 36 hours.",
            es: "Lideré un equipo de 3 para crear en 36 horas un agente de IA conversacional para personas mayores, con alertas de emergencia.",
            pt: "Liderei uma equipe de 3 para criar em 36 horas um agente de IA conversacional para idosos, com alertas de emergência."
        },
        description: {
            en: "Led a 3-person team in a 36-hour hackathon to build a full-stack conversational AI agent for seniors, featuring emergency alerts and live data.",
            es: "Dirigió un equipo de 3 personas en un hackathon de 36 horas para construir un agente de IA conversacional full-stack para personas mayores.",
            pt: "Liderou uma equipe de 3 pessoas em um hackathon de 36 horas para construir um agente de IA conversacional full-stack para idosos."
        },
        tags: ["Python", "Gemini", "Flask", "JavaScript"],
        links: [
            { kind: "demo", url: "https://seniorhelper.netlify.app/" },
            { kind: "code", url: "https://github.com/PaulPio/SeniorHelper" }
        ]
    },
    {
        id: "prof-summarizer",
        category: "personal",
        year: "2026",
        image: "assets/thumbs/prof-summarizer.png",
        title: {
            en: "ProfSummarizer",
            es: "ProfSummarizer",
            pt: "ProfSummarizer"
        },
        summary: {
            en: "Turns lecture recordings into Cornell notes, flashcards and quizzes. Used by 5 FIU students; test scores up 20%.",
            es: "Convierte grabaciones de clase en notas Cornell, flashcards y quizzes. La usan 5 estudiantes de FIU; notas 20% más altas.",
            pt: "Transforma gravações de aula em notas Cornell, flashcards e quizzes. Usada por 5 alunos da FIU; notas 20% maiores."
        },
        description: {
            en: "AI lecture tool used by 5 FIU students processing 50+ lectures weekly — raised average test scores 20%. Turns recordings into Cornell Notes, flashcards, and quizzes. Serverless Supabase Edge Functions for transcription, summarization, and chat — secured with Google OAuth and PostgreSQL.",
            es: "Herramienta de IA para clases usada por 5 estudiantes de FIU con 50+ clases semanales — subió 20% el promedio en exámenes. Convierte grabaciones en notas Cornell, flashcards y quizzes. Backend serverless en Supabase Edge Functions con OAuth de Google y PostgreSQL.",
            pt: "Ferramenta de IA para aulas usada por 5 alunos da FIU com 50+ aulas semanais — aumentou em 20% a média nas provas. Transforma gravações em notas Cornell, flashcards e quizzes. Backend serverless com Supabase Edge Functions, OAuth Google e PostgreSQL."
        },
        tags: ["TypeScript", "React 19", "Supabase", "Gemini", "Vercel"],
        links: [
            { kind: "demo", url: "https://prof-summarizer.vercel.app/" },
            { kind: "code", url: "https://github.com/PaulPio/Prof-Summarizer" }
        ]
    },
    {
        id: "plate-spotter",
        category: "personal",
        year: "2026",
        image: "assets/thumbs/plate-spotter.png",
        title: {
            en: "PlateSpotter AI",
            es: "PlateSpotter IA",
            pt: "PlateSpotter IA"
        },
        summary: {
            en: "Production PWA that scans license plates with Gemini Vision and syncs to Google Sheets: ~80% faster logging.",
            es: "PWA en producción que escanea placas con Gemini Vision y sincroniza con Google Sheets: registro ~80% más rápido.",
            pt: "PWA em produção que lê placas com Gemini Vision e sincroniza com o Google Sheets: registro ~80% mais rápido."
        },
        description: {
            en: "Production PWA for auto shops to log license plates with Gemini Vision scanning, Flash Lite text formatting, and Google Sheets sync — cutting repair-order logging time by ~80% across two offices.",
            es: "PWA en producción para talleres: escaneo de placas con Gemini Vision, formato con Flash Lite y sync a Google Sheets — reduce ~80% el tiempo de registro de órdenes.",
            pt: "PWA em produção para oficinas: leitura de placas com Gemini Vision, formatação com Flash Lite e sync com Google Sheets — corta ~80% o tempo de registro de ordens."
        },
        tags: ["React 19", "TypeScript", "Gemini Vision", "PWA", "Tailwind CSS"],
        links: [
            { kind: "demo", url: "https://plate-spotter.vercel.app" },
            { kind: "code", url: "https://github.com/PaulPio/plate-spotter" }
        ]
    },
    {
        id: "iot-lab",
        category: "personal",
        year: "2026",
        image: "assets/thumbs/iot.png",
        title: {
            en: "ESP32 & Raspberry Pi IoT Lab",
            es: "Lab IoT ESP32 y Raspberry Pi",
            pt: "Lab IoT ESP32 e Raspberry Pi"
        },
        summary: {
            en: "ESP32 sensor servers plus a Raspberry Pi dashboard with history, charts and remote access over Tailscale.",
            es: "Servidores de sensores en ESP32 y un dashboard en Raspberry Pi con historial, gráficos y acceso remoto vía Tailscale.",
            pt: "Servidores de sensores no ESP32 e um dashboard no Raspberry Pi com histórico, gráficos e acesso remoto via Tailscale."
        },
        description: {
            en: "Personal IoT lab: ESP32 Wi-Fi web servers for LED control and DHT11 temp/humidity, plus a Raspberry Pi Flask dashboard with SQLite history, charts, and remote access via Tailscale.",
            es: "Lab IoT personal: servidores Wi-Fi en ESP32 para LED y DHT11, más un dashboard Flask en Raspberry Pi con historial SQLite, gráficos y acceso remoto vía Tailscale.",
            pt: "Lab IoT pessoal: servidores Wi-Fi no ESP32 para LED e DHT11, mais um dashboard Flask no Raspberry Pi com histórico SQLite, gráficos e acesso remoto via Tailscale."
        },
        tags: ["ESP32", "Raspberry Pi", "DHT11", "Flask", "SQLite"],
        links: [
            { kind: "code", url: "https://github.com/PaulPio/IOT" }
        ]
    },
    {
        id: "vibe-editing",
        category: "community",
        year: "2026",
        event: "INIT FIU Build",
        title: {
            en: "Vibe Editing Agent",
            es: "Vibe Editing Agent",
            pt: "Vibe Editing Agent"
        },
        summary: {
            en: "Edit video by typing what you want. I built word-timed transcription and speech edits, and benchmarked the planner LLMs.",
            es: "Edita video escribiendo lo que quieres. Construí la transcripción con tiempos por palabra y las ediciones por voz, y evalué los LLM planificadores.",
            pt: "Edite vídeo digitando o que você quer. Construí a transcrição com tempos por palavra e as edições por fala, e avaliei os LLMs planejadores."
        },
        description: {
            en: "INIT FIU Build, Fall 2026: a team app where you edit a video by typing requests like \"blur this person\" or \"cut the part where he talks about the weather\". An agent turns each request into calls to a fixed toolbox and writes an undoable edit timeline that a deterministic renderer applies. My merged PRs: word-timestamp transcription with faster-whisper (cached per video, with an API route and a Transcript panel), a find_speech tool so \"mute where he says X\" becomes a mute plan, and the planner-LLM research and benchmark, which scored 8 of 11 local and hosted models against safety and accuracy gates and recommended no hosted model, with Gemma 4 E4B as the local fallback.",
            es: "INIT FIU Build, otoño 2026: una app de equipo donde editas un video escribiendo pedidos como \"difumina a esta persona\" o \"corta la parte donde habla del clima\". Un agente convierte cada pedido en llamadas a un conjunto fijo de herramientas y escribe una línea de tiempo de edición que se puede deshacer, aplicada por un renderizador determinista. Mis PRs aprobados: transcripción con tiempos por palabra usando faster-whisper (en caché por video, con una ruta de API y un panel de transcripción), una herramienta find_speech para que \"silencia donde dice X\" se convierta en un plan de silencio, y la investigación y benchmark del LLM planificador, que evaluó 8 de 11 modelos locales y en la nube con criterios de seguridad y precisión y recomendó no usar un modelo en la nube, con Gemma 4 E4B como alternativa local.",
            pt: "INIT FIU Build, outono de 2026: um app de equipe onde você edita um vídeo digitando pedidos como \"desfoque esta pessoa\" ou \"corte a parte em que ele fala do tempo\". Um agente transforma cada pedido em chamadas a um conjunto fixo de ferramentas e escreve uma linha do tempo de edição reversível, aplicada por um renderizador determinístico. Meus PRs aprovados: transcrição com tempos por palavra usando faster-whisper (em cache por vídeo, com uma rota de API e um painel de transcrição), uma ferramenta find_speech para que \"silencie onde ele diz X\" vire um plano de silêncio, e a pesquisa e o benchmark do LLM planejador, que avaliou 8 de 11 modelos locais e na nuvem com critérios de segurança e precisão e recomendou nenhum modelo na nuvem, com o Gemma 4 E4B como alternativa local."
        },
        tags: ["Python", "faster-whisper", "LLM evals", "FastAPI", "React"],
        links: [
            { kind: "repo", url: "https://github.com/AlexWS12/build2026fall" },
            { kind: "pr", url: "https://github.com/AlexWS12/build2026fall/pull/26" }
        ]
    },
    {
        id: "nous-core",
        category: "community",
        year: "2026",
        event: {
            en: "Open source",
            es: "Open source",
            pt: "Open source"
        },
        image: "assets/thumbs/nous-core.png",
        title: {
            en: "OpenRouter Provider (nous-core)",
            es: "Provider OpenRouter (nous-core)",
            pt: "Provider OpenRouter (nous-core)"
        },
        summary: {
            en: "Certified OpenRouter provider for nous-core with shared ChatCompletions architecture; passed multi-round maintainer review.",
            es: "Provider certificado de OpenRouter para nous-core con arquitectura ChatCompletions compartida; superó varias rondas de review.",
            pt: "Provider certificado da OpenRouter para o nous-core com arquitetura ChatCompletions compartilhada; passou por várias rodadas de review."
        },
        description: {
            en: "Open-source contribution to nous-core: certified OpenRouter provider leaf with shared ChatCompletions architecture and model discovery. Passed multi-round maintainer review on auth fallback safety and API key validation.",
            es: "Contribución open source a nous-core: provider certificado de OpenRouter con arquitectura ChatCompletions compartida y descubrimiento de modelos. Superó varias rondas de review de mantenedores.",
            pt: "Contribuição open source ao nous-core: provider certificado da OpenRouter com arquitetura ChatCompletions compartilhada e descoberta de modelos. Passou por várias rodadas de review dos maintainers."
        },
        tags: ["TypeScript", "Node.js", "OpenRouter", "REST APIs", "LLM Infra"],
        links: [
            { kind: "pr", url: "https://github.com/orthogonalhq/nous-core/pull/410" },
            { kind: "repo", url: "https://github.com/orthogonalhq/nous-core" }
        ]
    },
    {
        id: "refocus",
        category: "community",
        year: "2026",
        event: "INIT FIU Build",
        image: "assets/thumbs/refocus.png",
        title: {
            en: "ReFocus",
            es: "ReFocus",
            pt: "ReFocus"
        },
        summary: {
            en: "Privacy-first desktop focus coach. On the Intelligence team, building local computer-vision models.",
            es: "Coach de concentración de escritorio que prioriza la privacidad. En el equipo de Inteligencia, con modelos locales de visión por computadora.",
            pt: "Coach de foco para desktop com privacidade em primeiro lugar. No time de Inteligência, com modelos locais de visão computacional."
        },
        description: {
            en: "AI-powered desktop productivity coach. On the Intelligence Team for INIT FIU Build — computer vision models that analyze engagement locally in real time for a privacy-first focus coach.",
            es: "Coach de productividad de escritorio con IA. En el equipo de Inteligencia de INIT FIU Build — visión por computadora local en tiempo real, privacy-first.",
            pt: "Coach de produtividade desktop com IA. No time de Inteligência do INIT FIU Build — visão computacional local em tempo real, privacy-first."
        },
        tags: ["Python", "OpenCV", "MediaPipe", "NumPy"],
        links: [
            { kind: "code", url: "https://github.com/AlexWS12/ReFocus" }
        ]
    },
    {
        id: "water-quality",
        category: "class",
        year: "2025",
        image: "assets/thumbs/water-quality.png",
        title: {
            en: "Water Quality Dashboard",
            es: "Tablero de Calidad del Agua",
            pt: "Painel de Qualidade da Água"
        },
        summary: {
            en: "Full-stack app for exploring ocean water-quality data with interactive charts and filters.",
            es: "App full-stack para explorar datos de calidad del agua del océano con gráficos y filtros interactivos.",
            pt: "App full-stack para explorar dados de qualidade da água do oceano com gráficos e filtros interativos."
        },
        description: {
            en: "Full-stack web app for monitoring ocean water quality data with interactive visualizations and real-time filtering.",
            es: "Aplicación web full-stack para monitorear datos de calidad del agua del océano con visualizaciones interactivas.",
            pt: "Aplicação web full-stack para monitorar dados de qualidade da água do oceano com visualizações interativas."
        },
        tags: ["Python", "Flask", "Streamlit", "MongoDB"],
        links: [
            { kind: "code", url: "https://github.com/PaulPio/ClassProjectIR2025" }
        ]
    },
    {
        id: "fiu-a3",
        category: "class",
        year: "2024",
        title: {
            en: "Event Organizer System",
            es: "Sistema Organizador de Eventos",
            pt: "Sistema Organizador de Eventos"
        },
        summary: {
            en: "Java CLI for managing events, with custom date classes, validation and sorting.",
            es: "CLI en Java para gestionar eventos, con clases de fecha propias, validación y ordenamiento.",
            pt: "CLI em Java para gerenciar eventos, com classes de data próprias, validação e ordenação."
        },
        description: {
            en: "Java CLI event management app with custom Date/DateTime classes, validation, exception handling, and OOP sorting.",
            es: "Aplicación CLI Java de gestión de eventos con clases Date/DateTime, validación y ordenamiento OOP.",
            pt: "Aplicativo CLI Java de gerenciamento de eventos com classes Date/DateTime, validação e ordenação OOP."
        },
        tags: ["Java", "OOP", "CLI"],
        links: [
            { kind: "code", url: "https://github.com/PaulPio/FIUProjects/tree/main/A3" }
        ]
    },
    {
        id: "fiu-a4",
        category: "class",
        year: "2024",
        title: {
            en: "Alphabet Sum Puzzle Solver",
            es: "Solucionador de Suma Alfabética",
            pt: "Solucionador de Soma Alfabética"
        },
        summary: {
            en: "Recursive backtracking solver for cryptarithmetic puzzles.",
            es: "Solucionador con backtracking recursivo para acertijos criptoaritméticos.",
            pt: "Solucionador com backtracking recursivo para quebra-cabeças criptoaritméticos."
        },
        description: {
            en: "Recursive backtracking CSP solver for cryptarithmetic puzzles with constraint satisfaction and pruning.",
            es: "Solucionador CSP de retroceso recursivo para rompecabezas criptoaritméticos.",
            pt: "Solucionador CSP de backtracking recursivo para quebra-cabeças criptoaritméticos."
        },
        tags: ["Java", "Algorithms", "Recursion"],
        links: [
            { kind: "code", url: "https://github.com/PaulPio/FIUProjects/tree/main/A4" }
        ]
    },
    {
        id: "data-utility",
        category: "class",
        year: "2024",
        title: {
            en: "Data Processing Utility",
            es: "Utilidad de Procesamiento de Datos",
            pt: "Utilitário de Processamento de Dados"
        },
        summary: {
            en: "Reusable Java utility for validation, file I/O, statistics and sorting.",
            es: "Utilidad Java reutilizable para validación, E/S de archivos, estadísticas y ordenamiento.",
            pt: "Utilitário Java reutilizável para validação, E/S de arquivos, estatísticas e ordenação."
        },
        description: {
            en: "Reusable Java utility for input validation, file I/O, statistical calculations, array manipulation, and sorting.",
            es: "Utilidad Java reutilizable para validación, E/S de archivos, cálculos estadísticos y ordenamiento.",
            pt: "Utilitário Java reutilizável para validação, E/S de arquivos, cálculos estatísticos e ordenação."
        },
        tags: ["Java", "OOP", "File I/O"],
        links: [
            { kind: "code", url: "https://github.com/PaulPio/FIUProjects" }
        ]
    }
];

const translations = {
    en: {
        skip_link: "Skip to content",
        nav_label: "Sections",
        nav_work: "Work",
        nav_exp: "Experience",
        nav_about: "About",
        nav_edu: "Education",
        nav_contact: "Contact",
        nav_links: "Links ↗",
        nav_resume: "Résumé ↓",
        lang_label: "Language",
        menu_open: "Open menu",
        menu_close: "Close menu",
        theme_to_light: "Switch to light theme",
        theme_to_dark: "Switch to dark theme",
        theme_light: "Light theme",
        theme_dark: "Dark theme",

        hero_eyebrow: "> Player 1 · Miami, FL",
        hero_title: "AI engineer who ships real systems for real users.",
        hero_intro: "I build production AI apps, vision tools, and agent infrastructure, from lecture copilots to smart-city IoT. CS student at FIU in Miami.",
        hero_open: "Open to SWE, AI/ML and Forward Deployed Engineer internships",
        scores_label: "High scores",

        work_eyebrow: "Work",
        work_title: "Projects",
        projects_count: "{n} projects",
        tabs_label: "Project categories",
        cat_hackathon: "Hackathons",
        cat_personal: "Personal",
        cat_community: "Open source & clubs",
        cat_class: "Class",
        cat_all: "All",
        link_demo: "Live demo ↗",
        link_code: "Code ↗",
        link_devpost: "Devpost ↗",
        link_pr: "Pull request ↗",
        link_repo: "Repo ↗",
        thumb_alt: "{title} screenshot",

        exp_eyebrow: "Experience",
        exp_title: "Where I've shipped",
        job_fiu_when: "Aug 2026 – Present",
        job_fiu_title: "Undergraduate Research Assistant",
        job_fiu_1: "Build C# and Unity modules for an XR/AR training program for the FIU Police Department, demoed on Apple Vision Pro.",
        job_fiu_2: "Integrated local LLM calls so the virtual character reacts to each trainee in real time.",
        job_fiu_3: "Created character animations through the Mixamo MCP pipeline and wrote Python logging that feeds the trainer review dashboard.",
        job_fiu_4: "Building a Kotlin Android watch app on the Samsung Health SDK that syncs wearable health data to our web server.",
        job_intern_title: "Software Engineer Intern",
        job_coral_when: "May – Jun 2026",
        job_coral_1: "Built an AI smart-city kiosk proof of concept on a Raspberry Pi 5 in 3 weeks.",
        job_coral_2: "Programmed a state-driven Pygame frontend that plays Gemini Veo avatar states (idle, listening, speaking) in real time.",
        job_buo_when: "Jan – Apr 2026",
        job_buo_1: "Built the core dining-hall data pipeline behind Buo's iOS app, live on the App Store.",
        job_buo_2: "Designed the database tables and used Mistral AI to normalize scraped meal data.",
        job_stride_when: "Dec 2025 – May 2026",
        job_stride_title: "Software Engineer",
        job_stride_1: "Sole engineer: shipped every feature from requirement to production across reservations, fleet availability and chargebacks.",
        job_stride_2: "Architected a 6-module dashboard on the Rently and HQ Car Rental APIs, saving 45+ hours of manual work a week.",
        job_stride_3: "Built DisputeDefender, which drafts bank-ready chargeback rebuttals from rental PDFs: 30 minutes down to under 3.",
        job_stride_earlier: "Earlier: Sales Supervisor, Sep 2022 – Dec 2025. I wrote the chargeback rebuttals by hand that I later automated.",
        stat_chargebacks: "faster chargebacks",
        stat_reservations_value: "5,000+",
        stat_reservations: "reservations / mo",
        stat_vehicles_value: "1,200+",
        stat_vehicles: "vehicles",
        stat_saved: "saved / week",

        about_eyebrow: "About",
        about_title: "Background and skills",
        about_1: "I'm an AI engineer in Miami and a CS student at FIU (GPA 3.82, B.S. expected Apr 2028), after finishing my A.A. at Miami Dade College with a 4.00. I build production systems that combine full-stack software with LLMs, computer vision, and IoT.",
        about_2: "Recent wins: 1st place at 305 SummerCodex (ResumeFit), 2nd place at ShellHacks 2026 (UtiliTies), 3rd place at MelHack 2026 (Alfred), and MLH Best Use of Tiger Data at SharkByte 2026 (SortArm).",
        skills_lang_label: "Languages",
        skills_ai_label: "AI",
        skills_ai: "Gemini · Claude · Gemma · Mistral AI · Hermes · local LLMs · agents · computer vision",
        skills_web_label: "Web & cloud",
        skills_hw_label: "Hardware & XR",
        skills_speaks_label: "Speaks",
        skills_speaks: "English · Spanish · Portuguese",

        edu_eyebrow: "Education",
        edu_title: "Degrees and certificates",
        edu_label: "Education",
        edu_fiu_degree: "B.S. Computer Science",
        edu_fiu_when: "Exp. Apr 2028 · GPA 3.82",
        edu_fiu_courses: "Data Structures & Algorithms · OOP · Database Systems · Software Engineering · Networks · OS",
        edu_mdc_degree: "A.A. Computer Science",
        activities_label: "Activities",
        amb_title: "Research Ambassador",
        amb_when: "Sep 2026 – Present",
        amb_desc: "I help FIU students discover and pursue undergraduate research across campus.",
        clubs_label: "Clubs:",
        certs_label: "Certificates",
        date_aug_2026: "Aug 2026",
        date_jul_2026: "Jul 2026",
        date_jun_2026: "Jun 2026",
        date_apr_2026: "Apr 2026",
        platzi_title: "20+ course certificates ↗",
        platzi_topics: "Web · Python · JS",

        contact_eyebrow: "Contact",
        contact_title: "Let's talk",
        contact_intro: "I'm looking for Software Engineering, AI/ML and Forward Deployed Engineer internships. Tell me what you're building.",
        contact_or_email: "Or email me directly:",
        all_links: "All links ↗",
        form_name: "Name",
        form_email: "Email",
        form_message: "Message",
        ph_name: "Your name",
        ph_email: "you@company.com",
        ph_message: "What are you working on?",
        form_send: "Send message",
        form_sending: "Sending…",
        form_sent: "Message sent. Thanks!",
        form_error: "Something went wrong. Try email instead.",
        footer_text: "© 2026 Paul Piotrowski · Insert coin to replay"
    },
    es: {
        skip_link: "Saltar al contenido",
        nav_label: "Secciones",
        nav_work: "Trabajo",
        nav_exp: "Experiencia",
        nav_about: "Sobre mí",
        nav_edu: "Educación",
        nav_contact: "Contacto",
        nav_links: "Links ↗",
        nav_resume: "CV ↓",
        lang_label: "Idioma",
        menu_open: "Abrir menú",
        menu_close: "Cerrar menú",
        theme_to_light: "Cambiar a tema claro",
        theme_to_dark: "Cambiar a tema oscuro",
        theme_light: "Tema claro",
        theme_dark: "Tema oscuro",

        hero_eyebrow: "> Jugador 1 · Miami, FL",
        hero_title: "Ingeniero de IA que lanza sistemas reales para usuarios reales.",
        hero_intro: "Construyo apps de IA en producción, herramientas de visión e infraestructura de agentes, de copilotos de clases a IoT de ciudad inteligente. Estudiante de CS en FIU, en Miami.",
        hero_open: "Disponible para pasantías de SWE, IA/ML y Forward Deployed Engineer",
        scores_label: "Récords",

        work_eyebrow: "Trabajo",
        work_title: "Proyectos",
        projects_count: "{n} proyectos",
        tabs_label: "Categorías de proyectos",
        cat_hackathon: "Hackathons",
        cat_personal: "Personales",
        cat_community: "Open source y clubes",
        cat_class: "De clase",
        cat_all: "Todos",
        link_demo: "Demo ↗",
        link_code: "Código ↗",
        link_devpost: "Devpost ↗",
        link_pr: "Pull request ↗",
        link_repo: "Repo ↗",
        thumb_alt: "Captura de {title}",

        exp_eyebrow: "Experiencia",
        exp_title: "Dónde he construido",
        job_fiu_when: "Ago 2026 – Presente",
        job_fiu_title: "Asistente de investigación de pregrado",
        job_fiu_1: "Desarrollo módulos en C# y Unity para un programa de entrenamiento XR/AR del Departamento de Policía de FIU, con demo en Apple Vision Pro.",
        job_fiu_2: "Integré llamadas a LLMs locales para que el personaje virtual reaccione a cada aprendiz en tiempo real.",
        job_fiu_3: "Creé animaciones de personajes con el pipeline Mixamo MCP y escribí logging en Python que alimenta el dashboard de revisión de instructores.",
        job_fiu_4: "Desarrollo una app en Kotlin para relojes Android con el Samsung Health SDK que sincroniza datos de salud del wearable con nuestro servidor web.",
        job_intern_title: "Pasante de ingeniería de software",
        job_coral_when: "May – Jun 2026",
        job_coral_1: "Construí en 3 semanas una prueba de concepto de kiosco de ciudad inteligente con IA sobre una Raspberry Pi 5.",
        job_coral_2: "Programé un frontend Pygame basado en estados que reproduce los estados del avatar hechos con Gemini Veo (idle, listening, speaking) en tiempo real.",
        job_buo_when: "Ene – Abr 2026",
        job_buo_1: "Construí el pipeline de datos de comedores que impulsa la app iOS de Buo, disponible en el App Store.",
        job_buo_2: "Diseñé las tablas de la base de datos y usé Mistral AI para normalizar los datos de menús extraídos.",
        job_stride_when: "Dic 2025 – May 2026",
        job_stride_title: "Ingeniero de software",
        job_stride_1: "Único ingeniero: llevé cada funcionalidad del requisito a producción en reservas, disponibilidad de flota y contracargos.",
        job_stride_2: "Diseñé un dashboard de 6 módulos sobre las APIs de Rently y HQ Car Rental, ahorrando 45+ horas de trabajo manual por semana.",
        job_stride_3: "Desarrollé DisputeDefender, que redacta refutaciones de contracargos listas para el banco a partir de contratos en PDF: de 30 minutos a menos de 3.",
        job_stride_earlier: "Antes: Supervisor de ventas, sep 2022 – dic 2025. Redactaba a mano las refutaciones de contracargos que luego automaticé.",
        stat_chargebacks: "contracargos más rápidos",
        stat_reservations_value: "5,000+",
        stat_reservations: "reservas / mes",
        stat_vehicles_value: "1,200+",
        stat_vehicles: "vehículos",
        stat_saved: "ahorradas / semana",

        about_eyebrow: "Sobre mí",
        about_title: "Perfil y habilidades",
        about_1: "Soy ingeniero de IA en Miami y estudiante de CS en FIU (GPA 3.82, B.S. esperado abr 2028), tras terminar mi A.A. en Miami Dade College con 4.00. Construyo sistemas en producción que combinan full-stack con LLMs, visión por computadora e IoT.",
        about_2: "Logros recientes: 1.er lugar en 305 SummerCodex (ResumeFit), 2.º lugar en ShellHacks 2026 (UtiliTies), 3.er lugar en MelHack 2026 (Alfred) y MLH Best Use of Tiger Data en SharkByte 2026 (SortArm).",
        skills_lang_label: "Lenguajes",
        skills_ai_label: "IA",
        skills_ai: "Gemini · Claude · Gemma · Mistral AI · Hermes · LLMs locales · agentes · visión por computadora",
        skills_web_label: "Web y nube",
        skills_hw_label: "Hardware y XR",
        skills_speaks_label: "Idiomas",
        skills_speaks: "Inglés · Español · Portugués",

        edu_eyebrow: "Educación",
        edu_title: "Títulos y certificados",
        edu_label: "Educación",
        edu_fiu_degree: "B.S. en Ciencias de la Computación",
        edu_fiu_when: "Esperado abr 2028 · GPA 3.82",
        edu_fiu_courses: "Estructuras de Datos y Algoritmos · POO · Bases de Datos · Ingeniería de Software · Redes · SO",
        edu_mdc_degree: "A.A. en Ciencias de la Computación",
        activities_label: "Actividades",
        amb_title: "Embajador de investigación",
        amb_when: "Sep 2026 – Presente",
        amb_desc: "Ayudo a estudiantes de FIU a descubrir y conseguir oportunidades de investigación de pregrado en todo el campus.",
        clubs_label: "Clubes:",
        certs_label: "Certificados",
        date_aug_2026: "Ago 2026",
        date_jul_2026: "Jul 2026",
        date_jun_2026: "Jun 2026",
        date_apr_2026: "Abr 2026",
        platzi_title: "20+ certificados de cursos ↗",
        platzi_topics: "Web · Python · JS",

        contact_eyebrow: "Contacto",
        contact_title: "Hablemos",
        contact_intro: "Busco pasantías en Ingeniería de Software, IA/ML y Forward Deployed Engineer. Cuéntame qué estás construyendo.",
        contact_or_email: "O escríbeme directamente:",
        all_links: "Todos los links ↗",
        form_name: "Nombre",
        form_email: "Correo",
        form_message: "Mensaje",
        ph_name: "Tu nombre",
        ph_email: "tu@empresa.com",
        ph_message: "¿En qué estás trabajando?",
        form_send: "Enviar mensaje",
        form_sending: "Enviando…",
        form_sent: "Mensaje enviado. ¡Gracias!",
        form_error: "Algo salió mal. Prueba por correo.",
        footer_text: "© 2026 Paul Piotrowski · Inserta una moneda para volver a jugar"
    },
    pt: {
        skip_link: "Pular para o conteúdo",
        nav_label: "Seções",
        nav_work: "Trabalho",
        nav_exp: "Experiência",
        nav_about: "Sobre",
        nav_edu: "Educação",
        nav_contact: "Contato",
        nav_links: "Links ↗",
        nav_resume: "Currículo ↓",
        lang_label: "Idioma",
        menu_open: "Abrir menu",
        menu_close: "Fechar menu",
        theme_to_light: "Mudar para o tema claro",
        theme_to_dark: "Mudar para o tema escuro",
        theme_light: "Tema claro",
        theme_dark: "Tema escuro",

        hero_eyebrow: "> Jogador 1 · Miami, FL",
        hero_title: "Engenheiro de IA que entrega sistemas reais para usuários reais.",
        hero_intro: "Construo apps de IA em produção, ferramentas de visão e infraestrutura de agentes, de copilotos de aula a IoT de cidade inteligente. Aluno de CS na FIU, em Miami.",
        hero_open: "Disponível para estágios de SWE, IA/ML e Forward Deployed Engineer",
        scores_label: "Recordes",

        work_eyebrow: "Trabalho",
        work_title: "Projetos",
        projects_count: "{n} projetos",
        tabs_label: "Categorias de projetos",
        cat_hackathon: "Hackathons",
        cat_personal: "Pessoais",
        cat_community: "Open source e clubes",
        cat_class: "De aula",
        cat_all: "Todos",
        link_demo: "Demo ↗",
        link_code: "Código ↗",
        link_devpost: "Devpost ↗",
        link_pr: "Pull request ↗",
        link_repo: "Repo ↗",
        thumb_alt: "Captura de {title}",

        exp_eyebrow: "Experiência",
        exp_title: "Onde já entreguei",
        job_fiu_when: "Ago 2026 – Presente",
        job_fiu_title: "Assistente de pesquisa de graduação",
        job_fiu_1: "Desenvolvo módulos em C# e Unity para um programa de treinamento XR/AR do Departamento de Polícia da FIU, com demo no Apple Vision Pro.",
        job_fiu_2: "Integrei chamadas a LLMs locais para que o personagem virtual reaja a cada trainee em tempo real.",
        job_fiu_3: "Criei animações de personagens com o pipeline Mixamo MCP e escrevi logging em Python que alimenta o dashboard de revisão dos instrutores.",
        job_fiu_4: "Desenvolvo um app em Kotlin para relógios Android com o Samsung Health SDK que sincroniza dados de saúde do wearable com nosso servidor web.",
        job_intern_title: "Estagiário de engenharia de software",
        job_coral_when: "Mai – Jun 2026",
        job_coral_1: "Construí em 3 semanas uma prova de conceito de quiosque de cidade inteligente com IA em um Raspberry Pi 5.",
        job_coral_2: "Programei um frontend Pygame baseado em estados que reproduz os estados do avatar feitos com Gemini Veo (idle, listening, speaking) em tempo real.",
        job_buo_when: "Jan – Abr 2026",
        job_buo_1: "Construí o pipeline de dados de refeitórios por trás do app iOS da Buo, disponível na App Store.",
        job_buo_2: "Projetei as tabelas do banco de dados e usei Mistral AI para normalizar os dados de cardápios coletados.",
        job_stride_when: "Dez 2025 – Mai 2026",
        job_stride_title: "Engenheiro de software",
        job_stride_1: "Único engenheiro: levei cada funcionalidade do requisito à produção em reservas, disponibilidade de frota e estornos.",
        job_stride_2: "Arquitetei um dashboard de 6 módulos sobre as APIs Rently e HQ Car Rental, economizando 45+ horas de trabalho manual por semana.",
        job_stride_3: "Desenvolvi o DisputeDefender, que redige contestações de estorno prontas para o banco a partir de contratos em PDF: de 30 minutos para menos de 3.",
        job_stride_earlier: "Antes: Supervisor de vendas, set 2022 – dez 2025. Redigia à mão as contestações de estorno que depois automatizei.",
        stat_chargebacks: "estornos mais rápidos",
        stat_reservations_value: "5.000+",
        stat_reservations: "reservas / mês",
        stat_vehicles_value: "1.200+",
        stat_vehicles: "veículos",
        stat_saved: "economizadas / semana",

        about_eyebrow: "Sobre",
        about_title: "Perfil e habilidades",
        about_1: "Sou engenheiro de IA em Miami e aluno de CS na FIU (GPA 3.82, B.S. previsto abr 2028), após concluir meu A.A. no Miami Dade College com 4.00. Construo sistemas em produção que combinam full-stack com LLMs, visão computacional e IoT.",
        about_2: "Conquistas recentes: 1º lugar no 305 SummerCodex (ResumeFit), 2º lugar no ShellHacks 2026 (UtiliTies), 3º lugar no MelHack 2026 (Alfred) e MLH Best Use of Tiger Data no SharkByte 2026 (SortArm).",
        skills_lang_label: "Linguagens",
        skills_ai_label: "IA",
        skills_ai: "Gemini · Claude · Gemma · Mistral AI · Hermes · LLMs locais · agentes · visão computacional",
        skills_web_label: "Web e nuvem",
        skills_hw_label: "Hardware e XR",
        skills_speaks_label: "Idiomas",
        skills_speaks: "Inglês · Espanhol · Português",

        edu_eyebrow: "Educação",
        edu_title: "Diplomas e certificados",
        edu_label: "Educação",
        edu_fiu_degree: "B.S. em Ciência da Computação",
        edu_fiu_when: "Previsto abr 2028 · GPA 3.82",
        edu_fiu_courses: "Estruturas de Dados e Algoritmos · POO · Bancos de Dados · Engenharia de Software · Redes · SO",
        edu_mdc_degree: "A.A. em Ciência da Computação",
        activities_label: "Atividades",
        amb_title: "Embaixador de pesquisa",
        amb_when: "Set 2026 – Presente",
        amb_desc: "Ajudo estudantes da FIU a descobrir e conquistar oportunidades de pesquisa de graduação pelo campus.",
        clubs_label: "Clubes:",
        certs_label: "Certificados",
        date_aug_2026: "Ago 2026",
        date_jul_2026: "Jul 2026",
        date_jun_2026: "Jun 2026",
        date_apr_2026: "Abr 2026",
        platzi_title: "20+ certificados de cursos ↗",
        platzi_topics: "Web · Python · JS",

        contact_eyebrow: "Contato",
        contact_title: "Vamos conversar",
        contact_intro: "Busco estágios em Engenharia de Software, IA/ML e Forward Deployed Engineer. Me conte o que você está construindo.",
        contact_or_email: "Ou me envie um e-mail:",
        all_links: "Todos os links ↗",
        form_name: "Nome",
        form_email: "E-mail",
        form_message: "Mensagem",
        ph_name: "Seu nome",
        ph_email: "voce@empresa.com",
        ph_message: "No que você está trabalhando?",
        form_send: "Enviar mensagem",
        form_sending: "Enviando…",
        form_sent: "Mensagem enviada. Obrigado!",
        form_error: "Algo deu errado. Tente por e-mail.",
        footer_text: "© 2026 Paul Piotrowski · Insira uma moeda para jogar de novo"
    }
};

// ---------- State ----------

const LANGS = ['en', 'es', 'pt'];
let currentLang = readStored('lang', LANGS) || 'en';
let currentCategory = 'hackathon';

function readStored(key, allowed) {
    try {
        const value = localStorage.getItem(key);
        return allowed.includes(value) ? value : null;
    } catch {
        return null;
    }
}

function store(key, value) {
    try { localStorage.setItem(key, value); } catch { /* private mode: keep it for this visit only */ }
}

const t = () => translations[currentLang];

// A value that is either a plain string or { en, es, pt }.
function loc(value) {
    if (value && typeof value === 'object') return value[currentLang] ?? value.en;
    return value;
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---------- Boot ----------

document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initTheme();
    initTabs();
    initMenu();
    initActiveNav();
    initContactForm();
    render();
});

function render() {
    updateLanguage();
    renderScores();
    renderTabs();
    renderProjects();
    updateThemeControls();
}

// ---------- Language ----------

function initLanguage() {
    const select = document.getElementById('lang-selector');
    if (select) {
        select.addEventListener('change', (e) => setLanguage(e.target.value));
    }
    document.querySelectorAll('[data-lang]').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
}

function setLanguage(lang) {
    if (!LANGS.includes(lang)) return;
    currentLang = lang;
    store('lang', lang);
    render();
}

function updateLanguage() {
    const strings = t();
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const value = strings[el.dataset.i18n];
        if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const value = strings[el.dataset.i18nPlaceholder];
        if (value !== undefined) el.placeholder = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const value = strings[el.dataset.i18nAria];
        if (value !== undefined) el.setAttribute('aria-label', value);
    });

    const select = document.getElementById('lang-selector');
    if (select) select.value = currentLang;
    document.querySelectorAll('[data-lang]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
    });

    const count = document.getElementById('projects-count');
    if (count) count.textContent = strings.projects_count.replace('{n}', projects.length);

    const menuBtn = document.getElementById('menu-button');
    if (menuBtn) {
        const open = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-label', open ? strings.menu_close : strings.menu_open);
    }
}

// ---------- Theme (dark by default; the choice is remembered) ----------

const ICON_SUN = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" /><path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" /></svg>';
const ICON_MOON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 9.6A5.6 5.6 0 0 1 6.4 2.5a5.6 5.6 0 1 0 7.1 7.1z" /></svg>';

function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function initTheme() {
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
        btn.addEventListener('click', () => {
            const next = currentTheme() === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            store('theme', next);
            updateThemeControls();
        });
    });
}

function updateThemeControls() {
    const strings = t();
    const dark = currentTheme() === 'dark';
    // Each control shows the theme it switches to.
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
        btn.setAttribute('aria-label', dark ? strings.theme_to_light : strings.theme_to_dark);
        if (btn.hasAttribute('data-theme-label')) {
            btn.innerHTML = (dark ? ICON_SUN : ICON_MOON) + `<span>${escapeHtml(dark ? strings.theme_light : strings.theme_dark)}</span>`;
        } else {
            btn.innerHTML = dark ? ICON_SUN : ICON_MOON;
        }
    });
}

// ---------- High scores ----------

function renderScores() {
    const body = document.getElementById('scores-body');
    if (!body) return;
    body.innerHTML = projects.filter(p => p.award).map(p => {
        const where = [loc(p.event), loc(p.prize)].filter(Boolean).map(escapeHtml).join(' · ');
        return `<tr>
            <td><span class="pp-award small">${escapeHtml(loc(p.award))}</span></td>
            <th scope="row" class="body">${escapeHtml(loc(p.title))}</th>
            <td class="small pp-muted">${where}</td>
            <td class="meta">${escapeHtml(p.year)}</td>
        </tr>`;
    }).join('');
}

// ---------- Category tabs ----------

function categoryCount(category) {
    return category === 'all' ? projects.length : projects.filter(p => p.category === category).length;
}

function renderTabs() {
    const list = document.getElementById('project-tabs');
    if (!list) return;
    const strings = t();
    const cats = [...CATEGORIES.filter(c => categoryCount(c) > 0), 'all'];
    list.innerHTML = cats.map(cat => {
        const selected = cat === currentCategory;
        const count = String(categoryCount(cat)).padStart(2, '0');
        return `<button class="pp-tab label" role="tab" type="button" id="tab-${cat}" data-category="${cat}"
            aria-selected="${selected}" aria-controls="projects-container" tabindex="${selected ? 0 : -1}">
            ${escapeHtml(strings['cat_' + cat])}<span class="pp-count meta">${count}</span>
        </button>`;
    }).join('');
    const panel = document.getElementById('projects-container');
    if (panel) panel.setAttribute('aria-labelledby', `tab-${currentCategory}`);
}

function initTabs() {
    const list = document.getElementById('project-tabs');
    if (!list) return;
    list.addEventListener('click', (e) => {
        const tab = e.target.closest('[role="tab"]');
        if (tab) selectCategory(tab.dataset.category);
    });
    // Arrow keys, Home and End move between tabs.
    list.addEventListener('keydown', (e) => {
        const tabs = [...list.querySelectorAll('[role="tab"]')];
        const index = tabs.findIndex(tab => tab.dataset.category === currentCategory);
        let next = null;
        if (e.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (!next) return;
        e.preventDefault();
        selectCategory(next.dataset.category);
    });
}

// renderTabs() replaces the buttons, so a tab that had focus (keyboard or click)
// hands it to the newly selected tab; otherwise focus would fall back to <body>.
function selectCategory(category) {
    const list = document.getElementById('project-tabs');
    const hadFocus = !!list && list.contains(document.activeElement);
    currentCategory = category;
    renderTabs();
    renderProjects();
    if (hadFocus) document.getElementById(`tab-${category}`)?.focus();
}

// ---------- Project cards ----------

function thumbHtml(project, forceBlank = false) {
    const title = loc(project.title);
    if (project.image && !forceBlank) {
        const alt = t().thumb_alt.replace('{title}', () => title);
        return `<div class="pp-thumb"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(alt)}"
            loading="lazy" decoding="async" data-project="${escapeHtml(project.id)}" onerror="thumbFallback(this)"></div>`;
    }
    return `<div class="pp-thumb" aria-hidden="true"><div class="pp-thumb-blank"><span class="label">${escapeHtml(title)}</span></div></div>`;
}

// onerror handler: a screenshot that fails to load becomes the blank state.
function thumbFallback(img) {
    img.onerror = null;
    const project = projects.find(p => p.id === img.dataset.project);
    const thumb = img.closest('.pp-thumb');
    if (thumb && project) thumb.outerHTML = thumbHtml(project, true);
}

function cardHtml(project) {
    const strings = t();
    const meta = [loc(project.event), project.year].filter(Boolean).map(escapeHtml).join(' · ');
    const award = project.award ? `<span class="pp-award small">${escapeHtml(loc(project.award))}</span>` : '';
    const tags = project.tags.slice(0, 3).map(tag => `<li class="pp-tag meta">${escapeHtml(tag)}</li>`).join('');
    const links = project.links.map(link =>
        `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(strings['link_' + link.kind])}</a>`
    ).join('');
    return `<article class="pp-card">
        ${thumbHtml(project)}
        <div class="pp-card-meta meta">${meta}</div>
        <h3 class="pp-card-title heading">${escapeHtml(loc(project.title))}${award}</h3>
        <p class="pp-card-desc body">${escapeHtml(loc(project.summary))}</p>
        <ul class="pp-tags">${tags}</ul>
        <div class="pp-links small">${links}</div>
    </article>`;
}

function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    const list = currentCategory === 'all' ? projects : projects.filter(p => p.category === currentCategory);
    container.innerHTML = list.map(cardHtml).join('');
}

// ---------- Mobile menu ----------

function initMenu() {
    const button = document.getElementById('menu-button');
    const menu = document.getElementById('mobile-menu');
    if (!button || !menu) return;

    const setOpen = (open) => {
        menu.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? t().menu_close : t().menu_open);
        button.innerHTML = open
            ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>'
            : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" /></svg>';
    };

    button.addEventListener('click', () => setOpen(menu.hidden));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.hidden) {
            setOpen(false);
            button.focus();
        }
    });
    // Closing the menu when the layout grows past the phone breakpoint.
    window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => {
        if (e.matches) setOpen(false);
    });
}

// ---------- Active section in the nav ----------

function initActiveNav() {
    const ids = ['work', 'experience', 'about', 'contact'];
    const links = document.querySelectorAll('.pp-nav a[href^="#"]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(link => {
                if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
    });
}

// ---------- Contact form (Formspree) ----------

function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form) return;

    const show = (key, tone) => {
        if (!status) return;
        status.textContent = t()[key];
        status.className = 'pp-hint small' + (tone ? ` pp-hint-${tone}` : '');
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submit = form.querySelector('[type="submit"]');
        if (submit) submit.disabled = true;
        show('form_sending');
        try {
            const res = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });
            if (res.ok) {
                form.reset();
                show('form_sent', 'success');
            } else {
                show('form_error', 'danger');
            }
        } catch {
            show('form_error', 'danger');
        } finally {
            if (submit) submit.disabled = false;
        }
    });
}
