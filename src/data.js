// Language-independent data. Everything that gets translated lives in
// src/content/en.js and src/content/pt-BR.js, which must keep the same shape.
export const profile = {
  name: 'Rodolfo Londero',
  initials: 'RL',
  email: 'rodolfopl@gmail.com',
  github: 'https://github.com/rodolfoplondero',
  linkedin: 'https://www.linkedin.com/in/rodolfolondero',
  // Add the PDF to public/ and set this to
  // `${import.meta.env.BASE_URL}resume.pdf` to show the download button.
  resumeFile: '',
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

export const links = {
  openWithExternal: 'https://github.com/rodolfoplondero/vscode-open-with-external',
  openWithExternalMarketplace:
    'https://marketplace.visualstudio.com/items?itemName=rodolfoplondero.open-with-external',
  cleanr: 'https://github.com/rodolfoplondero/cleanr',
  imagesOrganizer: 'https://github.com/rodolfoplondero/images-organizer',
  uipathAiAssociate:
    'https://credentials.uipath.com/197c563d-d0d9-47fe-8386-464202a8cdc5#acc.90ukQXih',
}
