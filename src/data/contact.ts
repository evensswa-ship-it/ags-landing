/** Page de contact : formulaire seul. Les sujets viennent de sujets.ts (`/contact?sujet=…`). */
export const contact = {
  path: '/contact',
  breadcrumb: 'Contact',
  meta: {
    title: 'Contact : présentez votre projet IA · AGS & Co',
    description:
      'Présentez votre projet IA, demandez un atelier ou échangez sur un partenariat. AGS & Co vous répond sous 24 h, à Rouen, à Paris ou à distance.',
  },
  title: { lead: 'Quel sujet', rest: 'souhaitez-vous faire avancer ?' },
  intro: 'Quelques lignes suffisent. Une personne lit chaque message et vous répond.',
  next: {
    title: 'Ce qui se passe ensuite',
    steps: [
      { title: 'Nous lisons votre demande', text: 'Vous recevez une réponse sous 24 h, même si nous ne sommes pas les bonnes personnes.' },
      { title: 'Nous échangeons si c’est utile', text: 'Nous vous proposons un appel ou une visite, à Rouen, à Paris ou à distance.' },
      { title: 'Vous décidez', text: 'Le périmètre et le prix sont écrits avant tout engagement.' },
    ],
    direct: 'Vous préférez l’e-mail ?',
  },
  form: {
    title: 'Votre demande',
    endpoint: 'https://formspree.io/f/mdajrjnp',
    subject: 'Site AGS & Co',
    placeholder: 'Sélectionner',
    fields: {
      sujet: 'Sujet',
      firstName: 'Prénom',
      email: 'E-mail professionnel',
      company: 'Entreprise ou réseau',
      size: 'Effectif (facultatif)',
    },
    sizes: ['Moins de 10 personnes', '10 à 49', '50 à 249', '250 et plus'],
    rgpd: "Vos données sont utilisées uniquement pour traiter votre demande. Conformément au RGPD, vous disposez d’un droit d’accès et de suppression : evens@agsandco.fr",
    aiNotice: 'Votre message peut être préparé par un collaborateur IA ; une personne valide chaque réponse.',
    submit: 'Envoyer ma demande',
    sending: 'Envoi en cours…',
    success: 'Message envoyé. On vous répond sous 24 h.',
    error: 'Le message n’est pas parti. Réessayez, ou écrivez-nous à evens@agsandco.fr.',
  },
}
