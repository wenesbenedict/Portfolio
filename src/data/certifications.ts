export interface CertificationItem {
  id: string
  index: string
  code: string
  issuer?: string
  title: string
  date?: string
  accent: 'red' | 'cyan' | 'violet'
  certificateFile: string
  verificationUrl?: string
}

export const certificationsData: CertificationItem[] = [
  {
    id: 'html-essentials',
    index: '01',
    code: '<H>',
    issuer: 'Cisco Networking Academy',
    title: 'HTML Essentials',
    date: 'Completed 2026',
    accent: 'red',
    certificateFile: '/certificates/html-essentials.pdf',
  },
  {
    id: 'css-essentials',
    index: '02',
    code: '{CSS}',
    issuer: 'Cisco Networking Academy',
    title: 'CSS Essentials',
    date: 'Completed 2026',
    accent: 'cyan',
    certificateFile: '/certificates/css-essentials.pdf',
  },
  {
    id: 'javascript-essentials-1',
    index: '03',
    code: '{JS}',
    issuer: 'Cisco Networking Academy',
    title: 'JavaScript Essentials 1',
    date: 'Completed 2026',
    accent: 'red',
    certificateFile: '/certificates/javascript-essentials-1.pdf',
  },
  {
    id: 'cloud-digital-leader',
    index: '04',
    code: 'GCP',
    issuer: 'Google Cloud',
    title: 'Cloud Digital Leader',
    date: 'Completed 2026',
    accent: 'violet',
    certificateFile: '/certificates/cloud-digital-leader.pdf',
  },
  {
    id: 'artificial-intelligence-fundamentals',
    index: '05',
    code: 'AI',
    issuer: 'IBM SkillsBuild',
    title: 'Artificial Intelligence Fundamentals',
    date: 'Completed 2026',
    accent: 'cyan',
    certificateFile: '/certificates/artificial-intelligence-fundamentals.pdf',
    verificationUrl: 'https://www.credly.com/badges/8320a73c-e7de-41f9-8a35-0704f1d3690b',
  },
  {
    id: 'aiml-course-certificate',
    index: '06',
    code: 'AI/ML',
    title: 'AI/ML Course Certificate',
    accent: 'violet',
    certificateFile: '/certificates/aiml-course-certificate.pdf',
  },
]
