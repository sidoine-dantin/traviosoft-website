import type { TourText } from '../types';

export const tour: TourText = {
  metaTitle: 'Vídeo de Traviosoft en 3 minutos',
  metaDescription: 'Un vídeo de 3 minutos: un viaje a medida en Traviosoft, desde la primera solicitud hasta la factura final.',
  title: 'Mira el recorrido en 3 minutos',
  lead: 'Un viaje a medida en Traviosoft, desde la primera solicitud del cliente hasta la factura final.',
  showsTitle: 'En el vídeo',
  shows: [
    'Llega la solicitud y se convierte en presupuesto',
    'Servicios del catálogo, con el margen en cada línea',
    'La propuesta que tu cliente abre en su móvil',
    'El anticipo, las reservas y el itinerario día a día',
    'Las facturas y el panel'
  ],
  formTitle: 'Dinos quién eres y el vídeo empieza al momento',
  firstName: 'Nombre',
  lastName: 'Apellidos',
  email: 'Email profesional',
  workEmailError: 'Usa la dirección de email de tu agencia, por favor.',
  jobTitle: 'Cargo',
  company: 'Nombre de la empresa',
  companyType: 'Tipo de empresa',
  choose: 'Elegir',
  types: [
    { v: 'tailor-made', label: 'Viajes a medida para particulares (FIT)' },
    { v: 'dmc', label: 'DMC o agencia receptiva' },
    { v: 'mice', label: 'MICE y eventos' },
    { v: 'groups', label: 'Grupos' },
    { v: 'tour-operator', label: 'Turoperador' },
    { v: 'other', label: 'Otro' }
  ],
  phone: 'Teléfono',
  optional: 'opcional',
  phoneHint: 'Con el prefijo del país, por ejemplo +34',
  monthly: 'Enviadme un email al mes con las novedades de Traviosoft',
  privacyLine: 'Usamos estos datos para responderte y, si marcas la casilla, para el email mensual. Consulta nuestra {privacy}.',
  privacyLink: 'política de privacidad',
  submit: 'Ver el recorrido',
  sending: 'Enviando',
  requiredError: 'Rellena este campo, por favor.',
  sendError: 'No se ha podido enviar el formulario. Inténtalo de nuevo o escribe a contact@traviosoft.com.',
  doneTitle: 'Aquí tienes el recorrido',
  doneBody: '¿Quieres verlo con tus propios viajes? Una demo de 30 minutos responde a tus preguntas.',
  demoCta: 'Reservar una demo',
  videoLabel: 'Vídeo del recorrido por Traviosoft'
};
