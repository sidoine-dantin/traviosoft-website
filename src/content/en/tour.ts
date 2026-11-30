import type { TourText } from '../types';

export const tour: TourText = {
  metaTitle: 'Traviosoft tour video',
  metaDescription: 'A 3-minute video of one tailor-made trip in Traviosoft, from the first request to the final invoice.',
  title: 'Watch the 3-minute tour',
  lead: 'One tailor-made trip in Traviosoft, from the client’s first request to the final invoice.',
  showsTitle: 'In the video',
  shows: [
    'The request arrives and becomes a quote',
    'Services from the catalog, with the margin on every line',
    'The proposal your client opens on their phone',
    'The deposit, the bookings and the day-by-day itinerary',
    'The invoices and the dashboard'
  ],
  formTitle: 'Tell us who you are and the video starts right away',
  firstName: 'First name',
  lastName: 'Last name',
  email: 'Work email',
  workEmailError: 'Please use the email address of your agency.',
  jobTitle: 'Job title',
  company: 'Company name',
  companyType: 'Type of company',
  choose: 'Choose',
  types: [
    { v: 'tailor-made', label: 'Tailor-made trips for individuals (FIT)' },
    { v: 'dmc', label: 'DMC or incoming agency' },
    { v: 'mice', label: 'MICE and events' },
    { v: 'groups', label: 'Groups' },
    { v: 'tour-operator', label: 'Tour operator' },
    { v: 'other', label: 'Other' }
  ],
  phone: 'Phone',
  optional: 'optional',
  phoneHint: 'With the country code, for example +34',
  monthly: 'Send me one email a month with what’s new in Traviosoft',
  privacyLine: 'We use these details to answer you and, if you tick the box, for the monthly email. See our {privacy}.',
  privacyLink: 'privacy policy',
  submit: 'Watch the tour',
  sending: 'Sending',
  requiredError: 'Please fill in this field.',
  sendError: 'The form could not be sent. Please try again, or write to contact@traviosoft.com.',
  doneTitle: 'Here is your tour',
  doneBody: 'Want to see it with your own trips? A 30-minute demo goes through your questions.',
  demoCta: 'Book a demo',
  videoLabel: 'Traviosoft tour video'
};
