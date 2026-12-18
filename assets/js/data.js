/* Todo el contenido vive aquí. Para agregar un proyecto, copia un bloque de PROJECTS.
   Cada texto es [español, inglés]. */
const T = {
  skip:["Ir a los proyectos","Skip to projects"],
  navHome:["Inicio","Home"], navAbout:["Sobre mí","About me"], navSkills:["Habilidades","Skills"], navWork:["Proyectos","Projects"], navVideo:["Video","Video"], navContact:["Contacto","Contact"],
  iBuild:["Construyo","I build"],
  from:["De graduarme en Telemática en la ESPOL a poner agentes de IA en producción.","From a Telematics degree at ESPOL to running AI agents in production."],
  ctaWork:["Probar demos","Try the demos"], cv:["Descargar CV en español","Download CV in English"],
  aboutTitle:["Hago que la IA trabaje con reglas claras","I make AI work within clear rules"],
  aboutText:["Dejo que el modelo converse y que el código decida lo que no puede fallar: precios, pagos y estados. Cuando hace falta criterio, entra una persona.","I let the model do the talking and code decide what can't go wrong: prices, payments and statuses. When judgement is needed, a person steps in."],
  skillTitle:["Habilidades técnicas","Technical skills"],
  skillLead:["Elige un área y mira en qué proyecto la puse a prueba.","Pick an area and see which project put it to the test."],
  seen:["Se ve en","See it in"],
  proTitle:["Habilidades profesionales","Professional skills"], studyTitle:["Formación y certificaciones","Education and certifications"],
  workTitle:["Lo que he resuelto","What I've solved"],
  workLead:["Gira el anillo y elige un proyecto.","Spin the ring and pick a project."],
  tapLead:["Toca un proyecto para abrirlo.","Tap a project to open it."], closeSheet:["Cerrar proyecto","Close project"], of:["de","of"],
  demoTitle:["Pruébalos tú","Try them yourself"], demoLead:["Estos tres se abren en un clic, sin registro.","These three open in one click, no sign-up."],
  alsoTitle:["También en acción","Also in action"],
  canTry:["Qué puedes probar","What you can try"], does:["Qué hace","What it does"], willSee:["Qué verás en el video","What you'll see in the video"],
  how:["Cómo lo resolví","How I solved it"], newTab:["se abre en otra pestaña","opens in a new tab"], close:["Cerrar video","Close video"],
  prev:["Proyecto anterior","Previous project"], next:["Proyecto siguiente","Next project"],
  figureAlt:["Kerly Cervantes de pie, con blazer negro y una laptop en la mano","Kerly Cervantes standing in a black blazer, holding a laptop"],
  yellowAlt:["Retrato de Kerly Cervantes con blazer amarillo","Portrait of Kerly Cervantes in a yellow blazer"],
  deskAlt:["Kerly Cervantes trabajando en su laptop en un escritorio blanco","Kerly Cervantes working on a laptop at a white desk"],
  problem:["El problema","The problem"], solved:["Lo que resolví","What I solved"],
  videoTitle:["También edito lo que construyo","I also edit what I build"],
  videoLead:["Programé mi propio set de grabación, con subtítulos, animaciones y doblaje. Elige un video.","I coded my own recording studio, with captions, animation and dubbing. Pick a video."],
  moreTitle:["Más cosas que he construido","More things I've built"],
  contactTitle:["¿Qué quieres resolver?","What do you want to solve?"],
  contactText:["Toca un tema y el mensaje se escribe solo.","Tap a topic and the message writes itself."], topicsLabel:["Temas","Topics"],
  formName:["Tu nombre","Your name"], formMsg:["Tu mensaje","Your message"], formSend:["Enviar mensaje","Send message"], phMsg:["Escribe tu mensaje","Write your message"], phName:["Tu nombre (opcional)","Your name (optional)"], orMail:["Trabajo en remoto desde Guayaquil. También por correo:","I work remotely from Guayaquil. Also by email:"],
  verseA:["Y todo lo que hagáis, hacedlo ","And whatever you do, do it "],
  verseB:["de corazón","heartily"],
  verseC:[", como para el Señor y no para los hombres.",", as to the Lord and not to men."],
  verseRef:["Colosenses 3:23","Colossians 3:23"],
  play:["Reproducir","Play"], pause:["Pausar","Pause"],
  sample:["Grabación real en WhatsApp, recortada y con los datos personales tapados. El pago es simulado.","Real WhatsApp recording, trimmed and with personal data hidden. The payment is simulated."],
  behind:["Lo que pasa detrás","What happens behind it"]
};

const ROLES = [["agentes de IA","AI agents"],["backend e integraciones","backends and integrations"],["productos completos","full products"],["demos de hackathon","hackathon demos"]];

const FACTS = [
  [["+5 años","5+ years"],["desarrollando software","building software"]],
  [["5.000 a 7.000","5,000 to 7,000"],["interacciones al día en el contact center donde trabajo","daily interactions at the contact center I work on"]],
  [["2 hackathons","2 hackathons"],["en 2026: Meta y NASA Space Apps","in 2026: Meta and NASA Space Apps"]]
];

/* [área, qué sé hacer, herramientas, ids de proyectos donde se ve] */
const SKILLS = [
  [["Agentes de IA","AI agents"],["Agentes de texto y voz que usan herramientas, responden con fuentes y saben cuándo pasar el caso a una persona.","Text and voice agents that use tools, answer with sources and know when to hand over to a person."],["ElevenLabs","OpenAI","Azure OpenAI","Claude","Meta Muse","Tool calling","RAG","Evals"],["hunter","proximacx","deed"]],
  [["Backend","Backend"],["APIs y microservicios que aguantan reintentos, pagos y avisos que llegan horas después.","APIs and microservices that survive retries, payments and callbacks that arrive hours later."],["NestJS","Node.js","Python","FastAPI",".NET Core","Laravel","Rust","WebSockets","OAuth2"],["marcimex","cuadrepedido","hunter"]],
  [["Frontend","Frontend"],["Interfaces claras en celular y computadora, también en 3D y sin conexión.","Clear interfaces on phone and desktop, including 3D and offline."],["React","TypeScript","Vue.js","Angular","Three.js","PWA","Extensiones de Chrome"],["basevital","vitgo","traductor"]],
  [["Datos","Data"],["Pipelines de un millón de registros y búsqueda por significado.","Million-record pipelines and search by meaning."],["PostgreSQL","MySQL","MongoDB","Redis","Milvus","Apache Spark","MinIO"],["proximacx","viralted"]],
  [["Nube y despliegue","Cloud and delivery"],["Llevo el producto hasta su dominio, con pruebas y entrega continua.","I take the product all the way to its domain, with tests and continuous delivery."],["Google Cloud","Cloudflare Workers","Azure","AWS Lambda","Docker","Kubernetes","Linux","CI/CD"],["marcimex","deed","vitgo","cuadrepedido"]],
  [["Voz y video","Voice and video"],["Transcripción, traducción, doblaje y edición, con modelos que corren en mi equipo.","Transcription, translation, dubbing and editing, with models running on my own machine."],["faster-whisper","Kokoro","FFmpeg","WebRTC","Ollama"],["traductor"]]
];

const PRO = [
  [["Llevo la idea hasta que se usa","I take ideas all the way to use"],["CuadrePedido, ViralTED y VITGO están en línea: diseño, código, despliegue y soporte.","CuadrePedido, ViralTED and VITGO are live: design, code, deployment and support."]],
  [["Trabajo bien contra reloj y en equipo","I work well in teams, against the clock"],["Dos hackathons en 2026, con demos que cualquiera puede abrir.","Two hackathons in 2026, with demos anyone can open."]],
  [["Explico lo técnico en simple","I explain technical things simply"],["Enseñé Python a jóvenes en Algorithmics y hago tutoriales en video.","I taught Python to young learners at Algorithmics and make video tutorials."]],
  [["Digo lo que falta","I say what's missing"],["Mis prototipos aclaran qué funciona, qué es simulado y qué queda pendiente.","My prototypes state what works, what is simulated and what is still pending."]]
];

const STUDY = [
  [["Ingeniería en Telemática","Telematics Engineering"],["ESPOL, 2017 a 2022","ESPOL, 2017 to 2022"]],
  [["Full Stack Developer","Full Stack Developer"],["ESPOL, 2024","ESPOL, 2024"],"https://drive.google.com/file/d/1FFbBsAE388wBJtoXONL6Y8CJ7nNY5-rn/view",["Ver certificado","View certificate"]],
  [["FullStack Web Dev","FullStack Web Dev"],["HackWomen México, 2024","HackWomen Mexico, 2024"],"https://drive.google.com/file/d/1uywuSpX1_7fgN1JygbcsrB0skBrDov2e/view",["Ver reconocimiento","View award"]],
  [["ISO/IEC 27000, seguridad de la información","ISO/IEC 27000, information security"],["SGS, en curso","SGS, in progress"]]
];

/* Temas del contacto: [botón, mensaje que se escribe solo] */
const TOPICS = [
  [["Agente de IA","AI agent"],["Quiero un agente de IA para vender o atender por WhatsApp.","I want an AI agent to sell or give support on WhatsApp."]],
  [["App o web","App or website"],["Necesito crear una app o una página web.","I need to build an app or a website."]],
  [["Conectar sistemas","Connect systems"],["Necesito conectar sistemas que hoy no se hablan entre sí.","I need to connect systems that don't talk to each other."]],
  [["Oferta de trabajo","Job offer"],["Tengo una oferta de trabajo y me gustaría conversar contigo.","I have a job offer and would like to talk with you."]]
];

/* Estado de cada proyecto: [etiqueta, texto del botón de demo] */
const STATES = {
  live:[["Demo en vivo","Live demo"],["Abrir demo","Open demo"]],
  video:[["Demo en video","Video demo"],["Ver el video","Watch the video"]],
  account:[["En línea, con cuenta","Online, account needed"],["Probar ViralTED","Try ViralTED"]],
  online:[["En línea","Online"]],
  prod:[["En producción","In production"]],
  internal:[["Herramienta interna","Internal tool"]],
  local:[["Corre en mi laptop","Runs on my laptop"]]
};

const PROJECTS = [
  { id:"deed", state:"live", demo:"https://store-assistant.atiendeme.workers.dev/demo",
    solves:["Un asistente de tienda que solo confirma lo que puede demostrar.","A store assistant that only confirms what it can prove."],
    tries:[["Pide como cliente, con texto, foto o nota de voz","Order as a customer by text, photo or voice note"],["Prepara el pedido desde la consola de la tienda","Prepare the order from the store console"],["Abre la prueba que respalda cada paso","Open the proof behind each step"]],
    note:["Sin registro. La tienda y los datos son inventados.","No sign-up. The store and its data are made up."],
    name:"Deed", bg:"#10241c", ink:"#f3f1e4", accent:"#f0c25a", thumb:"assets/img/mini/deed.webp",
    media:{video:"assets/video/deed-demo"}, ratio:"1200/746",
    tag:["Hackathon global de Meta, 2026. Equipo de dos personas","Meta Global AI Developer Hackathon, 2026. Team of two"],
    title:["Una IA que no puede mentir sobre lo que hizo","AI that can't lie about what it did"],
    problem:["Un asistente puede decir «tu pedido está confirmado» aunque el pedido no exista. El cliente llega a la tienda y no hay nada listo.","An assistant can say \"your order is confirmed\" when no order exists. The customer shows up and nothing is ready."],
    solved:["La IA solo propone. El código revisa cada paso y lo da por hecho cuando hay una prueba: el mensaje del cliente o el toque de un empleado. Recibe pedidos por texto, foto de una lista o nota de voz.","The AI only suggests. Code checks every step and counts it once there is proof: the customer's message or a worker's tap. It takes orders by text, photo of a list or voice note."],
    tech:["TypeScript","Cloudflare Workers","Meta Muse Spark","Muse Voice Transcribe"],
    links:[[["Código","Code"],"https://github.com/HackMet/deed-ledger"]] },

  { id:"basevital", state:"live", demo:"https://base-vital.pages.dev",
    solves:["El chequeo de salud de un astronauta, en un minuto.","An astronaut's health check in one minute."],
    tries:[["Haz el chequeo diario","Do the daily check-in"],["Gira el cuerpo 3D y toca un sensor","Rotate the 3D body and tap a sensor"],["Cambia el escenario y mira qué pasa","Switch the scenario and see what happens"]],
    note:["Sin registro. Sensores simulados.","No sign-up. Simulated sensors."],
    name:"Base Vital", bg:"#1f5fe0", ink:"#ffffff", accent:"#ffffff", thumb:"assets/img/mini/basevital.webp",
    media:{img:"assets/img/vital.webp"}, ratio:"1280/800",
    tag:["NASA Space Apps Guayaquil, 2026. Trabajo en equipo","NASA Space Apps Guayaquil, 2026. Team project"],
    title:["Chequeo diario para astronautas, por voz y sin internet","A daily check-in for astronauts, by voice and offline"],
    problem:["En una misión no hay conexión garantizada ni tiempo para formularios. El chequeo de salud tiene que ser corto y claro.","On a mission there is no guaranteed connection and no time for forms. A health check has to be short and clear."],
    solved:["Responde por voz, mira el resultado sobre un cuerpo 3D que se puede girar y recibe una sola acción. Todo corre en el navegador. Es un prototipo y nunca diagnostica.","Answer by voice, see the result on a 3D body you can rotate, and get one single action. Everything runs in the browser. It is a prototype and never diagnoses."],
    tech:["React","TypeScript","React Three Fiber","Vosk","PWA"],
    links:[[["Código","Code"],"https://github.com/AymanElS4/Hackathon--Health_Monitoring"]] },

  { id:"vitgo", state:"live", demo:"https://activa-gye.agentpulqora.workers.dev/lugares",
    solves:["Encuentra dónde entrenar en Guayaquil.","Find where to train in Guayaquil."],
    tries:[["Filtra por zona, actividad y horario","Filter by area, activity and time"],["Cambia entre lista y mapa","Switch between list and map"],["Busca lugares cerca de ti","Find places near you"]],
    note:["Sin registro para explorar.","No sign-up needed to explore."],
    name:"VITGO", bg:"#0d1a33", ink:"#f4f6fb", accent:"#ff7a2e", thumb:"assets/img/mini/vitgo.webp",
    media:{img:"assets/img/vitgo.webp"}, ratio:"1280/800",
    tag:["Proyecto académico, en línea","Academic project, live"],
    title:["Dónde entrenar en Guayaquil y quién te acompaña","Where to train in Guayaquil, and who helps you"],
    problem:["Encontrar dónde hacer deporte cerca, y un nutricionista que dé seguimiento, implica buscar en muchos sitios distintos.","Finding a place to exercise nearby, and a nutritionist who follows up, means searching many different sites."],
    solved:["Lugares reales tomados de OpenStreetMap, con mapa, filtros y comparador. El paciente pide atención, un nutricionista acepta y arma su calendario.","Real places from OpenStreetMap, with a map, filters and side-by-side comparison. Patients ask for care; a nutritionist accepts and builds their calendar."],
    tech:["TypeScript","Supabase","Leaflet","Cloudflare Workers","Playwright"],
    links:[[["Código","Code"],"https://github.com/kercmari/activa-gye"]] },

  { id:"hunter", state:"video", demo:"",
    solves:["Un agente que vende por WhatsApp, del saludo a la factura.","An agent that sells on WhatsApp, from hello to invoice."],
    tries:[["El agente pide los datos para cotizar","The agent asks for the details it needs to quote"],["Registra el contrato y envía el enlace de pago","It registers the contract and sends the payment link"],["El cliente paga y recibe su comprobante","The customer pays and gets a receipt"]],
    note:T.sample,
    name:"Hunter Bot", bg:"#f4a9c0", ink:"#2a0d1a", accent:"#7a0f3c", thumb:"assets/img/mini/hunter.webp", chat:true,
    tag:["Agente de ventas por WhatsApp, con ElevenLabs","WhatsApp sales agent, with ElevenLabs"],
    title:["De la cotización a la factura sin salir del chat","From quote to invoice without leaving the chat"],
    problem:["Cotizar, registrar el contrato, cobrar y facturar pasaba por varias manos. Y un modelo de lenguaje no debe inventar precios ni dar un pago por hecho.","Quoting, registering the contract, charging and invoicing went through several hands. And a language model must not make up prices or assume a payment."],
    solved:["Ocho herramientas conectadas al agente. El modelo elige cuál usar; el precio, el contrato y el estado del pago salen siempre del backend. Si el cliente repite un paso, se reutiliza el mismo contrato.","Eight tools wired to the agent. The model picks which one to use; price, contract and payment status always come from the backend. If the customer repeats a step, the same contract is reused."],
    tech:["ElevenLabs","NestJS","PostgreSQL","WhatsApp Cloud API","HubSpot"],
    links:[[["Código","Code"],"https://github.com/kercmari/hunter-api"]] },

  { id:"viralted", state:"account", demo:"https://viralted.com/",
    solves:["Tareas repetitivas que terminan en un archivo listo.","Repetitive chores that end in a finished file."],
    tries:[["Convierte un JSON en Excel","Turn JSON into Excel"],["Crea un QR ya validado","Create a validated QR code"],["Arma tarjetas para imprimir","Build print-ready cards"]],
    note:["Pide crear una cuenta.","Asks you to create an account."],
    name:"ViralTED", bg:"#ffffff", ink:"#17121f", accent:"#e86a00", thumb:"assets/img/mini/viralted.webp",
    media:{img:"assets/img/viralted.webp"}, ratio:"1500/650",
    tag:["Producto propio, en línea","My own product, live"],
    title:["Pequeñas herramientas que entregan el archivo listo","Small tools that hand you the finished file"],
    problem:["Pasar un JSON a Excel, hacer tarjetas en serie o un QR con logo son tareas cortas que se comen la tarde.","Turning JSON into Excel, making cards in bulk or a QR with a logo are short tasks that eat the afternoon."],
    solved:["Un catálogo de herramientas con cuentas, historial y cuotas. Cada una recibe datos y devuelve un archivo para descargar. Los trabajos largos pasan por una cola y no bloquean la página.","A catalogue of tools with accounts, history and quotas. Each one takes data and returns a file to download. Long jobs go through a queue and never block the page."],
    tech:["React","NestJS","Python","PostgreSQL","Docker","Cloudflare"],
    links:[] },

  { id:"cuadrepedido", state:"online", demo:"",
    solves:["Campañas de comida y ropa, con cupos, pagos y entregas en un solo panel.","Food and clothing campaigns, with slots, payments and deliveries in one panel."],
    tries:[["El cliente separa su cupo desde WhatsApp","Customers reserve a slot through WhatsApp"],["Un asistente revisa los comprobantes","An assistant checks payment receipts"],["Una persona toma el chat cuando quiere","A person can take over the chat any time"]],
    note:["El panel es privado. En la imagen, dos campañas que ya cerraron.","The panel is private. Pictured: two campaigns that have already closed."],
    name:"CuadrePedido", bg:"#ff8a00", ink:"#1c1003", accent:"#1c1003", thumb:"assets/img/mini/cuadrepedido.webp",
    media:{img:"assets/img/cuadrepedido-campanas.webp"}, ratio:"1400/875",
    tag:["Producto propio, en línea","My own product, live"],
    title:["Pedidos del barrio, con cupos y entrega en vivo","Neighbourhood orders with limited slots and live delivery"],
    problem:["Quien vende por encargo lleva cupos, pagos y entregas en chats sueltos. Cuadrar todo al final del día quita tiempo para vender.","People who sell to order track slots, payments and deliveries across scattered chats. Squaring it all up takes time away from selling."],
    solved:["El cliente separa su cupo y entra con WhatsApp. El vendedor ve ventas, entregas y opiniones en un panel. Un asistente revisa los comprobantes y una persona puede tomar el chat cuando quiera.","Customers reserve a slot and sign in with WhatsApp. Sellers see sales, deliveries and reviews in one panel. An assistant checks payment receipts, and a person can take over the chat at any time."],
    tech:["React 19","NestJS","Rust","PostgreSQL","Docker","Cloudflare"],
    links:[[["Visitar el sitio","Visit the site"],"https://www.cuadrepedido.com/"]] },

  { id:"proximacx", state:"prod", demo:"",
    solves:["Entre 5.000 y 7.000 llamadas y chats al día, atendidos con agentes.","5,000 to 7,000 calls and chats a day, handled with agents."],
    tries:[["Atiende por teléfono y por WhatsApp","Handles phone and WhatsApp"],["Usa agentes de ElevenLabs en el chat","Uses ElevenLabs agents in the chat"],["Pasa al bot interno si el agente falla","Falls back to the in-house bot if the agent fails"]],
    note:["El portal es solo para clientes.","The portal is for customers only."],
    name:"Proxima CX", bg:"#170044", ink:"#f2efff", accent:"#ffb92e", thumb:"assets/img/mini/proximacx.webp",
    media:{img:"assets/img/proximacx.webp"}, ratio:"1280/800",
    tag:["Contact center con IA, en Próxima","AI contact center, at Próxima"],
    title:["Llamadas y chats atendidos por agentes, a diario","Calls and chats handled by agents, every day"],
    problem:["Una campaña de ventas o cobranza necesita miles de conversaciones al día, por teléfono y por WhatsApp, con el mismo criterio en todas.","A sales or collections campaign needs thousands of conversations a day, by phone and WhatsApp, with the same judgement in all of them."],
    solved:["Microservicios que mueven entre 5.000 y 7.000 interacciones diarias. Conecté agentes de ElevenLabs al chat de WhatsApp, con respaldo automático al bot interno si el agente falla.","Microservices moving 5,000 to 7,000 interactions a day. I connected ElevenLabs agents to the WhatsApp chat, with automatic fallback to the in-house bot if the agent fails."],
    tech:["Python","NestJS","Azure","ElevenLabs","WebSockets","RAG"],
    links:[[["Ver el producto","See the product"],"https://cx.proximasolves.com/"],[["Portal (requiere cuenta)","Portal (account required)"],"https://portal.cxproxima.app/contact-center/campaigns"]] },

  { id:"traductor", state:"local", demo:"",
    solves:["Hablo en español y la reunión me oye en inglés.","I speak Spanish and the meeting hears English."],
    tries:[["Pone subtítulos en Meet, Zoom y Teams","Adds captions to Meet, Zoom and Teams"],["Guarda la transcripción","Saves the transcript"],["Habla por mí con la voz traducida","Speaks for me in the translated voice"]],
    note:["Corre en mi laptop: el audio no sale a internet.","Runs on my laptop: audio never goes online."],
    name:["Traductor en vivo","Live translator"], bg:"#eceaf6", ink:"#17121f", accent:"#5a2bd8", thumb:null, mini:"ES → EN", pipe:true,
    tag:["Herramienta propia, corre en mi laptop","My own tool, runs on my laptop"],
    title:["Hablar en español y que la reunión me oiga en inglés","Speak Spanish and let the meeting hear English"],
    problem:["En una reunión en otro idioma, leer y responder a tiempo es difícil. Y no siempre puedes mandar el audio a un servicio externo.","In a meeting in another language, following and answering in time is hard. And you can't always send the audio to an outside service."],
    solved:["Un motor local y una extensión de Chrome para Meet, Zoom y Teams. Pone subtítulos traducidos, guarda la transcripción y hace que la reunión oiga mi voz traducida. El audio no sale a internet.","A local engine and a Chrome extension for Meet, Zoom and Teams. It adds translated captions, saves the transcript and lets the meeting hear my translated voice. Audio never leaves the machine."],
    tech:["Node.js","Python","faster-whisper","Qwen2.5","Kokoro","Chrome Extension"], links:[] },

  { id:"marcimex", state:"internal", demo:"", wide:true,
    solves:["Crédito en línea, pagos y cargas de datos para Marcimex y otras empresas.","Online credit, payments and data loads for Marcimex and other companies."],
    tries:[["Crédito en línea de Marcimex, con biometría de Uanataca y documentos","Marcimex online credit, with Uanataca biometrics and documents"],["Workers que llevan datos de SAP y SuccessFactors a Oracle","Workers that move data from SAP and SuccessFactors into Oracle"],["Solicitudes de pago que caducan solas y avisan a la tienda en línea","Payment requests that expire on their own and notify the online store"]],
    note:["Son sistemas internos de los clientes, por eso no hay demo ni código público.","These are the clients' internal systems, so there is no public demo or code."],
    name:["Consultoría en Qallariy","Consulting at Qallariy"], bg:"#e4e9fb", ink:"#17121f", accent:"#5a2bd8", thumb:null, mini:"SAP → Oracle", flow:true,
    tag:["Consultoría para Marcimex y otras empresas","Consulting for Marcimex and other companies"],
    title:["Sistemas internos que se hablan entre sí","Internal systems that talk to each other"],
    problem:["El crédito, los pagos y los datos de personal y materiales viven en sistemas distintos, y pasarlos a mano es lento.","Credit, payments, staff and materials data live in different systems, and moving them by hand is slow."],
    solved:["Trabajé en APIs y workers que los conectan: cada proceso masivo entra a una cola, corre aparte y deja su estado para consultarlo.","I worked on APIs and workers that connect them: each large process enters a queue, runs separately and leaves a status you can check."],
    tech:["NestJS","FastAPI","Oracle","SAP","Service Bus","Google Cloud"], links:[] }
];

const TOOLS = [
  ["cotizar_producto_nuevo",["El precio sale del catálogo","The price comes from the catalogue"]],
  ["registrar_contrato",["Si se repite, reutiliza el pendiente","If repeated, reuses the pending one"]],
  ["generar_link_pago",["Atado a ese contrato","Tied to that contract"]],
  ["consultar_estado_pago",["No le cree al chat: consulta el pago","Doesn't trust the chat: checks the payment"]],
  ["enviar_factura",["Cierra la venta","Closes the sale"]]
];

const FLOW = [["Herramienta interna","Internal tool"],["Worker","Worker"],["Proceso masivo en GCP","Large-scale process on GCP"]];

const PIPE = [
  [["Escucha","Listen"],"Silero VAD",["Corta el audio en frases","Splits audio into phrases"]],
  [["Transcribe","Transcribe"],"faster-whisper",["«¿Podemos mover la entrega al viernes?»","\"¿Podemos mover la entrega al viernes?\""]],
  [["Traduce","Translate"],"Qwen2.5",["\"Can we move the delivery to Friday?\"","\"Can we move the delivery to Friday?\""]],
  [["Habla","Speak"],"Kokoro",["Sale por un micrófono virtual a la reunión","Goes out to the meeting via a virtual microphone"]]
];

/* [archivo, título, qué tiene] */
const CLIPS = [
  ["deed-xray",["Explicar una idea en 12 segundos","Explaining an idea in 12 seconds"],["Animación con texto y formas","Animation with text and shapes"]],
  ["votar-deed",["Cómo votar, en 4 pasos","How to vote, in 4 steps"],["Tutorial con subtítulos animados","Tutorial with animated captions"]],
  ["tutorial-x",["Cómo crear una cuenta en X","How to create an X account"],["Pasos marcados sobre la pantalla del celular","Steps highlighted on the phone screen"]],
  ["deed-historia",["La historia detrás de Deed","The story behind Deed"],["Personajes animados, versión en inglés","Animated characters, English version"]]
];

const MORE = [
  [["Agente de conciliación logística","Logistics reconciliation agent"],["Cruza facturas contra un ERP y responde con la fuente de cada dato. El código decide, no el modelo. Prototipo con 71 pruebas.","Matches invoices against an ERP and cites the source of every figure. Code decides, not the model. Prototype with 71 tests."],"https://github.com/kercmari/erp-multi-agente"],
  [["BankOCR","BankOCR"],["Diseño de un onboarding bancario con lectura de documentos: riesgos, reglas y cuándo debe revisar una persona.","Design for bank onboarding with document reading: risks, rules and when a person must review."],"https://github.com/kercmari/bank-ocr"],
  [["MediRecordatorios","MediRecordatorios"],["Foto de la receta, confirmación y recordatorio con voz. Quita los datos personales antes de guardar. Prototipo.","Photo of the prescription, confirmation and a spoken reminder. Strips personal data before saving. Prototype."],null],
  [["Monitoreo de redes Wi-Fi","Wi-Fi network monitoring"],["Calidad de servicio y de experiencia en un mismo tablero, con agentes de medición y Elasticsearch. Con Yiam Rodríguez, ESPOL.","Service and experience quality in one dashboard, with measuring agents and Elasticsearch. With Yiam Rodríguez, ESPOL."],"https://github.com/kercmari/proyecto_monitoreo"],
  [["Dailys en Discord","Discord dailies"],["Bot que organiza y automatiza las reuniones diarias de un equipo.","Bot that organises and automates a team's daily stand-ups."],"https://github.com/kercmari/dayli_scrum_discord"],
  [["Notificaciones en tiempo real","Real-time notifications"],["Avisos instantáneos con historial, usando Socket.io y MongoDB.","Instant alerts with history, using Socket.io and MongoDB."],"https://github.com/kercmari/realtime"]
];
