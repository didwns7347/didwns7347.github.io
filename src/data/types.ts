export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  id: string
  title: string
  period: string
  companyId: string
  companyName: string
  stack: string[]
  summary: string
  highlights: string[]
  cover?: string
  gallery?: string[]
  featured?: boolean
  links?: ProjectLink[]
}

export type Company = {
  id: string
  name: string
  period: string
  note?: string
}

export type Profile = {
  name: string
  phone: string
  email: string
  careerLabel: string
  education: string
  mainStack: string[]
  headline: string
  summary: string
  github: string
  notion?: string
  photo?: string
}

export type EducationItem = {
  school: string
  major: string
  period: string
}

export type AwardItem = {
  title: string
  date: string
}
