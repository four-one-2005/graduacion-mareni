/**
 * ============================================================
 * CONFIGURACIÓN DE LA INVITACIÓN DE GRADUACIÓN
 * ============================================================
 * Edita aquí cualquier dato y al guardar se actualiza todo.
 */
window.GRADUACION_CONFIG = {
  // --- DATOS DE LA GRADUADA Y PROMOCIÓN ---
  nombreCorto: 'Mareni',
  nombreCompleto: 'Mareni Oliva Perez',
  inicialSello: 'M',
  promocion: 'PROMOCIÓN SUHANI · 2026',
  lemaPromocion: 'Siempre Unidos Hasta Alcanzar Nuestros Ideales',
  colegio: 'Unidad Educativa "Juan Lorenzo Campero A"',
  colegioCorto: 'U.E. JUAN LORENZO CAMPERO "A"',
  localidad: 'Buen Retiro · Diciembre 2026',

  // --- PORTADA DE GALA (PUERTAS 3D) ---
  portada: {
    etiquetaSuperior: 'UNA META ALCANZADA · UN NUEVO COMIENZO',
    subtitulo: 'Acto de Graduación',
    frase: 'Los sueños se construyen con esfuerzo y los logros más grandes se celebran en familia.',
    textoBoton: 'Abrir invitación',
    notaAudio: 'Celebración con música · Toca para descorrer el telón',
  },

  // --- FOTO PRINCIPAL (PROTEGIDA CONTRA DESCARGA) ---
  foto: {
    src: 'img/mareni.png',
    alt: 'Mareni Oliva Perez — Promoción SUHANI 2026',
  },

  // --- FECHA Y HORA DEL ACTO ---
  fechaISO: '2026-12-19T17:00:00-04:00',
  duracionHoras: 4,
  diaSemana: 'Sábado',
  diaNumero: '19',
  mesTexto: 'Diciembre',
  anioTexto: '2026',
  horaTexto: '17:00',
  horaSufijo: 'HRS.',
  textoCuentaCero: '¡Hoy celebramos este gran logro!',

  // --- INVITACIÓN OFICIAL Y MENSAJE PERSONAL ---
  invitacion: {
    etiqueta: 'INVITACIÓN FORMAL',
    titulo: 'Acto de',
    tituloCursiva: 'Graduación',
    textoOficial:
      'La Dirección, Plantel Docente, Padres de Familia y la Promoción SUHANI 2026 de la Unidad Educativa "Juan Lorenzo Campero A" tienen el agrado de invitar a Ud(s). al solemne Acto de Graduación.',
    textoPersonal:
      'Con gran alegría y emoción, quiero compartir contigo este importante logro en mi vida. Donde celebraremos juntos este triunfo.',
    remate: 'Tu presencia hará este momento aún más especial.',
  },

  // --- DETALLE DEL EVENTO Y UBICACIÓN ---
  evento: {
    etiqueta: 'FECHA Y LUGAR DEL ACTO',
    titulo: 'Te espero para',
    tituloCursiva: 'celebrar juntos',
    nombreActo: 'Acto de Graduación',
    detalleActo: 'Instalaciones del establecimiento educativo',
    lugar: 'U.E. Juan Lorenzo Campero "A"',
    subLugar: 'BUEN RETIRO · SANTA CRUZ',
    linkMaps: 'https://maps.app.goo.gl/8HmTycFxp3iFZpez9',
  },

  // --- CENA DE CELEBRACIÓN (DESPUÉS DEL ACTO) ---
  cena: {
    etiqueta: 'DESPUÉS DEL ACTO',
    titulo: 'Cena de Celebración',
    descripcion: 'Al concluir el acto, te invito a compartir una cena especial para seguir celebrando juntos.',
    hora: '20:00',
    horaSufijo: 'P.M.',
    lugar: 'En la casa de mi abuelita Eira',
    referencia: '',
    linkMaps: '',
  },

  // --- AGRADECIMIENTO (DEL FOLLETO OFICIAL) ---
  agradecimiento: {
    etiqueta: 'CON PROFUNDA GRATITUD',
    titulo: 'Palabras de',
    tituloCursiva: 'Agradecimiento',
    parrafos: [
      'Gracias a Dios, que me ha dado un tesoro muy valioso… mis padres, abuelitos, tíos, hermanos y amigos.',
      'Gracias a mis padres, que sin escatimar esfuerzo alguno sacrificaron gran parte de su vida para educarme.',
      'Gracias a mis maestros, por una vida de sacrificio y amor al servicio de la enseñanza.',
      'Gracias a todas las personas que de alguna manera contribuyeron a que hoy pueda cumplir este logro.',
    ],
    cierre: '¡Gracias de corazón y que Dios los bendiga!',
  },

  // --- GALERÍA DE RECUERDOS (FOTOS PROTEGIDAS, SIN VENTANA EMERGENTE) ---
  // forma: 'alta' (vertical) o 'ancha' (horizontal)
  galeria: {
    etiqueta: 'SIEMPRE UNIDOS',
    titulo: 'Recuerdos de',
    tituloCursiva: 'mi Promoción',
    intro: 'Momentos que guardaré siempre en el corazón junto a quienes caminaron conmigo hasta esta meta.',
    fotos: [
      { src: 'img/recuerdo-1.jpg', forma: 'alta', texto: 'Juntas hasta el final', alt: 'Mareni con su amiga de promoción' },
      { src: 'img/recuerdo-2.jpg', forma: 'ancha', texto: 'Amistades que se quedan', alt: 'Mareni con sus compañeras' },
      { src: 'img/recuerdo-3.jpg', forma: 'ancha', texto: 'Promoción SUHANI 2026', alt: 'Mareni con sus compañeras de la Promoción SUHANI 2026' },
    ],
  },

  // --- CONFIRMACIÓN DE ASISTENCIA (WHATSAPP) ---
  rsvp: {
    etiqueta: 'CONFIRMA TU PRESENCIA',
    titulo: 'Será un honor',
    tituloCursiva: 'contar contigo',
    descripcion: 'Por favor confírmame tu asistencia para recibirte con todo cariño.',
    placeholderNombre: 'Ej.: Familia Oliva / Tu nombre',
    whatsappNumero: '59167853574',
  },

  // --- CIERRE Y PIE DE PÁGINA ---
  despedida: {
    frase: 'Tu presencia hará este momento aún más especial.',
    firma: 'Con cariño, Mareni',
  },

  musica: {
    src: 'audio/musica.mp3',
    volumen: 0.65,
  },

  footer: {
    dedicatoria: 'Un detalle especial de su hermano Samir 🎓🤍',
    texto: '✨ ¿Te gustó esta invitación? Cotiza aquí',
    whatsappNumero: '59178063455',
    urlPublica: 'https://four-one-2005.github.io/graduacion-mareni/',
    mensaje:
      '¡Hola! ✨ Vi la invitación digital de "Acto de Graduación" 🎓 y me encantó. Me gustaría cotizar una parecida para mi evento. Referencia:',
  },
};
