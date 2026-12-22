// Language-independent data. Everything that gets translated lives in
// src/content/en.js and src/content/pt-BR.js, which must keep the same shape.
export const profile = {
  name: 'Rodolfo Londero',
  initials: 'RL',
  email: 'rodolfopl@gmail.com',
  github: 'https://github.com/rodolfoplondero',
  linkedin: 'https://www.linkedin.com/in/rodolfolondero',
  bootLine: '$ whoami → Senior RPA Engineer',
  // Start of the RPA career; the "uptime" in the navbar is computed from it.
  rpaSince: '2022-02-01',
  timezone: 'America/Sao_Paulo',
}

// goatCounterCode must also be set in index.html's commented GoatCounter
// <script data-goatcounter> snippet — the two must match.
export const analytics = {
  goatCounterCode: '',
  countPath: 'TOTAL',
}

// Google Docs exports the current version of the document as a PDF, so editing
// the CV in Drive updates the download. Each document must be shared as
// "anyone with the link can view", or visitors land on a sign-in page.
const googleDocPdf = (id) => `https://docs.google.com/document/d/${id}/export?format=pdf`

export const links = {
  resumeEn: googleDocPdf('11o2geql0G-Dq06Zrv4RPNnkkzz17c9bx1LCzlT9QFpA'),
  resumePtBr: googleDocPdf('1Z55svNfU6ET_76eOYZnLYevDIr9CB4r8beZldkddcnc'),
  openWithExternal: 'https://github.com/rodolfoplondero/vscode-open-with-external',
  openWithExternalMarketplace:
    'https://marketplace.visualstudio.com/items?itemName=rodolfoplondero.open-with-external',
  cleanr: 'https://github.com/rodolfoplondero/cleanr',
  imagesOrganizer: 'https://github.com/rodolfoplondero/images-organizer',
  uipathAiAssociate:
    'https://credentials.uipath.com/197c563d-d0d9-47fe-8386-464202a8cdc5#acc.90ukQXih',
}
