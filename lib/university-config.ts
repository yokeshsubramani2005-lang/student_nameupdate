// ─── SVCE University Configuration ────────────────────────────────────────────
// Modular design: to add a new university, add a new key under UNIVERSITIES.

export type Department = 'ECE' | 'CSE'
export type University = 'SVCE'

export interface DepartmentConfig {
  label: string
  subjects: string[]
  driveFolder: string
  color: string
  icon: string
}

export interface UniversityConfig {
  name: string
  shortName: string
  departments: Record<string, DepartmentConfig>
}

export const UNIVERSITIES: Record<University, UniversityConfig> = {
  SVCE: {
    name: 'Sri Venkateswara College of Engineering',
    shortName: 'SVCE',
    departments: {
      ECE: {
        label: 'Electronics & Communication Engineering',
        subjects: [
          'Electrochemistry',
          'Photochemistry',
          'Nano Chemistry',
          'Chemical Sensors',
          'Instrumentation',
          'Embedded Systems',
          'Signals & Systems',
          'Communication Systems',
          'VLSI Design',
        ],
        driveFolder: process.env.DRIVE_FOLDER_ECE || '',
        color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
        icon: 'memory',
      },
      CSE: {
        label: 'Computer Science & Engineering',
        subjects: [
          'Data Structures',
          'Operating Systems',
          'DBMS',
          'Computer Networks',
          'AI & ML',
          'Software Engineering',
        ],
        driveFolder: process.env.DRIVE_FOLDER_CSE || '',
        color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        icon: 'code',
      },
    },
  },
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getUniversity(uni: string): UniversityConfig {
  return UNIVERSITIES[(uni as University)] ?? UNIVERSITIES.SVCE
}

export function getDepartment(uni: string, dept: string): DepartmentConfig {
  const u = getUniversity(uni)
  return u.departments[dept] ?? u.departments['CSE']
}

export function getSubjects(uni: string, dept: string): string[] {
  return getDepartment(uni, dept).subjects
}

export function inferSubjectFromFilename(filename: string, subjects: string[]): string {
  const lower = filename.toLowerCase().replace(/[_-]/g, ' ')
  for (const subject of subjects) {
    const keywords = subject.toLowerCase().split(' ')
    if (keywords.some(kw => kw.length > 3 && lower.includes(kw))) {
      return subject
    }
  }
  return 'General'
}
