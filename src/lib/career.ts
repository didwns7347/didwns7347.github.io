function parseMonth(value: string, now: Date) {
  const match = value.match(/(\d{4})\.(\d{1,2})/)
  if (!match) return now.getFullYear() * 12 + now.getMonth()
  return Number(match[1]) * 12 + Number(match[2]) - 1
}

/** "2021.08 ~ 2023.10" 또는 "2023.10 ~ 재직 중" 형식의 기간을 개월 수로 바꿉니다. 시작·끝 달을 모두 포함합니다. */
export function periodMonths(period: string, now = new Date()) {
  const [start, end = ''] = period.split('~').map((part) => part.trim())
  return parseMonth(end, now) - parseMonth(start, now) + 1
}

export function formatMonths(months: number) {
  const years = Math.floor(months / 12)
  const rest = months % 12
  return [years ? `${years}년` : '', rest ? `${rest}개월` : ''].filter(Boolean).join(' ') || '0개월'
}

export function companyDuration(period: string) {
  return formatMonths(periodMonths(period))
}

export function displayPeriod(period: string) {
  return period.replace('재직 중', '현재')
}
