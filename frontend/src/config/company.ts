
// Configuration Layer
// Company Configuration:
// Centralize company identity and white-label branding.

export const companyConfig = {

  // Company identity.
  name: 'Resonance Rights Agency',
  shortName: 'RRA',
  tagline: 'Music Rights & Royalty Management',

  // Customer chat identity.
  assistantName: 'RRA Assistant',

  welcomeMessage:
    'Welcome to Resonance Rights Agency. How can we help you manage your music rights and royalties?',

  inputPlaceholder: 'Ask about music rights and royalties...',

  // Brand identity.
  branding: {
    logoText: 'RRA'
  },

  // Suggested customer questions.
  suggestedQuestions: [
    'What services does RRA offer?',
    'How do I register my music?',
    'What types of royalties can I collect?',
    'What are your pricing plans?',
    'When will I receive my royalties?',
    'Can I recover unpaid royalties?'
  ],

  // Demo transparency.
  disclaimer:
    'Resonance Rights Agency is a fictional company created for demonstration purposes.'

} as const;
