import type { TourText } from '../types';

export const tour: TourText = {
  metaTitle: 'Visite vidéo de Traviosoft',
  metaDescription: 'Une vidéo de 3 minutes : un voyage sur mesure dans Traviosoft, de la première demande à la facture finale.',
  title: 'Regardez la visite en 3 minutes',
  lead: 'Un voyage sur mesure dans Traviosoft, de la première demande du client à la facture finale.',
  showsTitle: 'Dans la vidéo',
  shows: [
    'La demande arrive et devient un devis',
    'Les prestations du catalogue, avec la marge sur chaque ligne',
    'La proposition que votre client ouvre sur son téléphone',
    'L’acompte, les réservations et l’itinéraire jour par jour',
    'Les factures et le tableau de bord'
  ],
  formTitle: 'Dites-nous qui vous êtes et la vidéo démarre aussitôt',
  firstName: 'Prénom',
  lastName: 'Nom',
  email: 'E-mail professionnel',
  workEmailError: 'Merci d’utiliser l’adresse e-mail de votre agence.',
  jobTitle: 'Fonction',
  company: 'Nom de l’entreprise',
  companyType: 'Type d’entreprise',
  choose: 'Choisir',
  types: [
    { v: 'tailor-made', label: 'Voyages sur mesure pour particuliers (FIT)' },
    { v: 'dmc', label: 'DMC ou agence réceptive' },
    { v: 'mice', label: 'MICE et événements' },
    { v: 'groups', label: 'Groupes' },
    { v: 'tour-operator', label: 'Tour-opérateur' },
    { v: 'other', label: 'Autre' }
  ],
  phone: 'Téléphone',
  optional: 'facultatif',
  phoneHint: 'Avec l’indicatif du pays, par exemple +33',
  monthly: 'M’envoyer un e-mail par mois sur les nouveautés de Traviosoft',
  privacyLine: 'Nous utilisons ces informations pour vous répondre et, si vous cochez la case, pour l’e-mail mensuel. Voir notre {privacy}.',
  privacyLink: 'politique de confidentialité',
  submit: 'Voir la visite',
  sending: 'Envoi',
  requiredError: 'Merci de remplir ce champ.',
  sendError: 'Le formulaire n’a pas pu être envoyé. Réessayez, ou écrivez à contact@traviosoft.com.',
  doneTitle: 'Voici votre visite',
  doneBody: 'Envie de la voir avec vos propres voyages ? Une démo de 30 minutes répond à vos questions.',
  demoCta: 'Réserver une démo',
  videoLabel: 'Vidéo de visite de Traviosoft'
};
