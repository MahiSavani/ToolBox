const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000

function localCalendarDate(year, month, day) {
  const date = new Date(0)
  date.setHours(0, 0, 0, 0)
  date.setFullYear(year, month, day)
  return date
}

export function parseDateInput(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '')
  if (!match) return null

  const [, yearText, monthText, dayText] = match
  const year = Number(yearText)
  const month = Number(monthText)
  const day = Number(dayText)
  const date = localCalendarDate(year, month - 1, day)

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null
  }
  return date
}

function daysInMonth(year, monthIndex) {
  if (monthIndex === 1) {
    const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
    return leapYear ? 29 : 28
  }
  return [3, 5, 8, 10].includes(monthIndex) ? 30 : 31
}

function addCalendarYears(date, years) {
  const year = date.getFullYear() + years
  const month = date.getMonth()
  const day = Math.min(date.getDate(), daysInMonth(year, month))
  return localCalendarDate(year, month, day)
}

function addCalendarMonths(date, months) {
  const absoluteMonth = date.getMonth() + months
  const year = date.getFullYear() + Math.floor(absoluteMonth / 12)
  const month = ((absoluteMonth % 12) + 12) % 12
  const day = Math.min(date.getDate(), daysInMonth(year, month))
  return localCalendarDate(year, month, day)
}

function utcDayNumber(date) {
  const utcDate = new Date(0)
  utcDate.setUTCFullYear(date.getFullYear(), date.getMonth(), date.getDate())
  utcDate.setUTCHours(0, 0, 0, 0)
  return utcDate.getTime() / MILLISECONDS_PER_DAY
}

export function calculateAge(dateOfBirth, today = new Date()) {
  const birthDate = typeof dateOfBirth === 'string' ? parseDateInput(dateOfBirth) : dateOfBirth
  if (!(birthDate instanceof Date) || Number.isNaN(birthDate.getTime())) {
    throw new RangeError('Enter a valid date of birth.')
  }

  const birth = localCalendarDate(birthDate.getFullYear(), birthDate.getMonth(), birthDate.getDate())
  const current = localCalendarDate(today.getFullYear(), today.getMonth(), today.getDate())
  if (birth > current) throw new RangeError('Date of birth cannot be in the future.')

  let years = current.getFullYear() - birth.getFullYear()
  if (addCalendarYears(birth, years) > current) years -= 1

  const yearAnchor = addCalendarYears(birth, years)
  let months = 0
  while (months < 11 && addCalendarMonths(yearAnchor, months + 1) <= current) {
    months += 1
  }

  const monthAnchor = addCalendarMonths(yearAnchor, months)
  const days = utcDayNumber(current) - utcDayNumber(monthAnchor)
  const totalDays = utcDayNumber(current) - utcDayNumber(birth)

  return {
    years,
    months,
    days,
    totalMonths: years * 12 + months,
    totalDays,
  }
}

function normalizeCalendarDate(value, label) {
  const date = typeof value === 'string' ? parseDateInput(value) : value
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new RangeError(`Choose a valid ${label} date.`)
  }
  return localCalendarDate(date.getFullYear(), date.getMonth(), date.getDate())
}

export function calculateDateDifference(startValue, endValue) {
  let start = normalizeCalendarDate(startValue, 'start')
  let end = normalizeCalendarDate(endValue, 'end')

  if (utcDayNumber(start) > utcDayNumber(end)) [start, end] = [end, start]

  let years = end.getFullYear() - start.getFullYear()
  if (addCalendarYears(start, years) > end) years -= 1

  const yearAnchor = addCalendarYears(start, years)
  let months = 0
  while (months < 11 && addCalendarMonths(yearAnchor, months + 1) <= end) {
    months += 1
  }

  const monthAnchor = addCalendarMonths(yearAnchor, months)
  const remainingDays = utcDayNumber(end) - utcDayNumber(monthAnchor)
  const totalDays = utcDayNumber(end) - utcDayNumber(start)

  return {
    years,
    months,
    weeks: Math.floor(remainingDays / 7),
    days: remainingDays % 7,
    totalDays,
  }
}