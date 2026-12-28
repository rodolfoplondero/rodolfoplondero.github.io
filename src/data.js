// Language-independent data. Everything that gets translated lives in
// src/content/en.js and src/content/pt-BR.js, which must keep the same shape.
export const profile = {
  name: 'Rodolfo Londero',
  email: 'rodolfopl@gmail.com',
  github: 'https://github.com/rodolfoplondero',
  linkedin: 'https://www.linkedin.com/in/rodolfolondero',
}

// The "CODE" of CODE.goatcounter.com. While empty, nothing is counted or shown.
// The GoatCounter setting "Allow adding visitor counts on your website" must be
// on, or the counts stay hidden.
export const analytics = {
  goatCounterCode: 'rodolfolondero',
}

// Comments are GitHub Discussions, through giscus (https://giscus.app). They need
// Discussions on in the repository and the giscus app installed on it. While
// categoryId is empty, the articles have no comments.
export const comments = {
  repo: 'rodolfoplondero/rodolfoplondero.github.io',
  repoId: 'MDEwOlJlcG9zaXRvcnkyMTE5MTcxNTk=',
  category: 'Announcements',
  categoryId: 'DIC_kwDODKGZZ84DOnm3',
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
  harnessXray: 'https://github.com/rodolfoplondero/harness-xray',
  uipathAiAssociate:
    'https://credentials.uipath.com/197c563d-d0d9-47fe-8386-464202a8cdc5#acc.90ukQXih',
}
