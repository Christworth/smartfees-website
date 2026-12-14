/** Malawi's 28 districts by region, plus common alternative spellings and city names. */
export const REGIONS = {
  Northern: ['Chitipa', 'Karonga', 'Likoma', 'Mzimba', 'Nkhata Bay', 'Rumphi'],
  Central: ['Dedza', 'Dowa', 'Kasungu', 'Lilongwe', 'Mchinji', 'Nkhotakota', 'Ntcheu', 'Ntchisi', 'Salima'],
  Southern: [
    'Balaka', 'Blantyre', 'Chikwawa', 'Chiradzulu', 'Machinga', 'Mangochi', 'Mulanje',
    'Mwanza', 'Neno', 'Nsanje', 'Phalombe', 'Thyolo', 'Zomba',
  ],
} as const

export type Region = keyof typeof REGIONS
export const DISTRICTS: string[] = Object.values(REGIONS).flat()

const ALIASES: Record<string, string> = {
  mzuzu: 'Mzimba',
  'mzuzu city': 'Mzimba',
  'lilongwe city': 'Lilongwe',
  'blantyre city': 'Blantyre',
  'zomba city': 'Zomba',
  limbe: 'Blantyre',
  nkhatabay: 'Nkhata Bay',
  'nkhata-bay': 'Nkhata Bay',
  'nkata bay': 'Nkhata Bay',
  nkhotakhota: 'Nkhotakota',
  'nkhota kota': 'Nkhotakota',
  chikhwawa: 'Chikwawa',
  ntchisi: 'Ntchisi',
  ntcheu: 'Ntcheu',
}

const key = (s: string) => s.trim().toLowerCase().replace(/\s+district$/, '').replace(/\s+/g, ' ')

/** Returns the official district name, or null if it is not recognised. */
export function normalizeDistrict(input: string | null | undefined): string | null {
  if (!input) return null
  const k = key(input)
  const exact = DISTRICTS.find((d) => d.toLowerCase() === k)
  return exact ?? ALIASES[k] ?? null
}

export function regionOf(district: string): Region | null {
  for (const [region, list] of Object.entries(REGIONS)) {
    if ((list as readonly string[]).includes(district)) return region as Region
  }
  return null
}
