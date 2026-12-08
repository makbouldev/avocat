import { BriefcaseBusiness, Building2, Gavel, Scale, UserRoundCheck, UsersRound } from 'lucide-react'

const icons = { BriefcaseBusiness, Building2, Gavel, Scale, UserRoundCheck, UsersRound }

export default function ExpertiseIcon({ name, className, strokeWidth = 1.45 }) {
  const Icon = icons[name]
  return <Icon className={className} aria-hidden="true" strokeWidth={strokeWidth} />
}
