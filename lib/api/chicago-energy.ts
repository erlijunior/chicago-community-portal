import type { EnergyRawRecord, EnergyRecord, EnergyFilters } from '@/lib/types/energy'
import { translateBuildingType, translateBuildingSubtype } from '@/lib/translations'

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!

/** Converte uma string para número, com valor padrão 0 */
const num = (val?: string): number => {
	if (!val) return 0
	const n = parseFloat(val)
	return isNaN(n) ? 0 : n
}

/** Transforma registro bruto da API em EnergyRecord normalizado */
export function normalizeRecord(raw: EnergyRawRecord, index: number): EnergyRecord {
	// Gera um ID único usando múltiplos campos para evitar colisões
	const idParts = [
		raw.community_area_name ?? 'unknown',
		raw.census_block ?? `idx-${index}`,
		raw.building_type ?? 'unknown-type',
		raw.building_subtype ?? 'unknown-subtype',
		raw.total_kwh ?? '0',
		raw.total_therms ?? '0',
	]
	const id = idParts.join('-').replace(/\s+/g, '-').toLowerCase()

	return {
		id,
		communityArea: raw.community_area_name ?? 'Desconhecido',
		censusBlock: raw.census_block ?? '',
		buildingType: translateBuildingType(raw.building_type ?? 'Unknown'),
		buildingSubtype: translateBuildingSubtype(raw.building_subtype ?? 'N/A'),
		monthlyKwh: [
			num(raw.kwh_january_2010),
			num(raw.kwh_february_2010),
			num(raw.kwh_march_2010),
			num(raw.kwh_april_2010),
			num(raw.kwh_may_2010),
			num(raw.kwh_june_2010),
			num(raw.kwh_july_2010),
			num(raw.kwh_august_2010),
			num(raw.kwh_september_2010),
			num(raw.kwh_october_2010),
			num(raw.kwh_november_2010),
			num(raw.kwh_december_2010),
		],
		totalKwh: num(raw.total_kwh),
		electricityAccounts: num(raw.electricity_accounts),
		zeroKwhAccounts: num(raw.zero_kwh_accounts),
		monthlyTherms: [
			num(raw.therm_january_2010),
			num(raw.therm_february_2010),
			num(raw.therm_march_2010),
			num(raw.therm_april_2010),
			num(raw.therm_may_2010),
			num(raw.therm_june_2010),
			num(raw.therm_july_2010),
			num(raw.therm_august_2010),
			num(raw.therm_september_2010),
			num(raw.therm_october_2010),
			num(raw.therm_november_2010),
			num(raw.therm_december_2010),
		],
		totalTherms: num(raw.total_therms),
		gasAccounts: num(raw.gas_accounts),
		kwhPerSqft: num(raw.kwh_total_sqft),
		thermsPerSqft: num(raw.therms_total_sqft),
		totalPopulation: num(raw.total_population),
		totalUnits: num(raw.total_units),
		averageStories: num(raw.average_stories),
		averageBuildingAge: num(raw.average_building_age),
		averageHdd: num(raw.average_hdd),
		averageCdd: num(raw.average_cdd),
		occupiedUnits: num(raw.occupied_units),
		occupiedUnitsPercentage: num(raw.occupied_units_percentage),
		renterOccupiedUnits: num(raw.renter_occupied_housing_units),
	}
}

/** Constrói parâmetros de query SODA a partir dos filtros */
function buildQueryParams(filters: Partial<EnergyFilters>): URLSearchParams {
	const params = new URLSearchParams()

	const whereClauses: string[] = []

	if (filters.search) {
		whereClauses.push(`upper(community_area_name) like '%${filters.search.toUpperCase()}%'`)
	}
	if (filters.buildingType) {
		whereClauses.push(`building_type='${filters.buildingType}'`)
	}
	if (filters.buildingSubtype) {
		whereClauses.push(`building_subtype='${filters.buildingSubtype}'`)
	}
	if (filters.communityArea) {
		whereClauses.push(`community_area_name='${filters.communityArea}'`)
	}

	// Adiciona filtro para excluir valores nulos no campo ordenado
	if (filters.sortField) {
		whereClauses.push(`${filters.sortField} IS NOT NULL`)
	}

	if (whereClauses.length > 0) {
		params.set('$where', whereClauses.join(' AND '))
	}

	if (filters.sortField) {
		params.set('$order', `${filters.sortField} ${filters.sortDir ?? 'desc'}`)
	}

	params.set('$limit', String(filters.limit ?? 50))
	params.set('$offset', String(filters.offset ?? 0))

	return params
}

/** Busca registros de energia do Portal de Dados de Chicago */
export async function fetchEnergyRecords(
	filters: Partial<EnergyFilters> = {},
): Promise<EnergyRecord[]> {
	const params = buildQueryParams(filters)
	const url = `${BASE_URL}?${params.toString()}`

	const response = await fetch(url)
	if (!response.ok) {
		throw new Error(`Erro ao carregar dados: ${response.status} ${response.statusText}`)
	}

	const raw: EnergyRawRecord[] = await response.json()
	return raw.map((r, i) => normalizeRecord(r, i))
}

/** Busca contagem total de registros que correspondem aos filtros */
export async function fetchRecordCount(filters: Partial<EnergyFilters> = {}): Promise<number> {
	const whereClauses: string[] = []

	if (filters.search) {
		whereClauses.push(`upper(community_area_name) like '%${filters.search.toUpperCase()}%'`)
	}
	if (filters.buildingType) {
		whereClauses.push(`building_type='${filters.buildingType}'`)
	}
	if (filters.buildingSubtype) {
		whereClauses.push(`building_subtype='${filters.buildingSubtype}'`)
	}
	if (filters.communityArea) {
		whereClauses.push(`community_area_name='${filters.communityArea}'`)
	}

	const params = new URLSearchParams()
	params.set('$select', 'count(*) as count')
	if (whereClauses.length > 0) {
		params.set('$where', whereClauses.join(' AND '))
	}

	const url = `${BASE_URL}?${params.toString()}`
	const response = await fetch(url)
	if (!response.ok) return 0

	const data = await response.json()
	return data[0]?.count ? parseInt(data[0].count) : 0
}

/** Busca valores distintos de uma coluna (para dropdowns de filtro) */
export async function fetchDistinctValues(column: string): Promise<string[]> {
	const params = new URLSearchParams()
	params.set('$select', `distinct ${column}`)
	params.set('$order', column)
	params.set('$limit', '200')

	const url = `${BASE_URL}?${params.toString()}`
	const response = await fetch(url)
	if (!response.ok) return []

	const data = await response.json()
	return data.map((row: Record<string, string>) => row[column]).filter(Boolean)
}

/** Busca um grande lote de registros para agregação do dashboard */
export async function fetchDashboardData(): Promise<EnergyRecord[]> {
	const params = new URLSearchParams()
	params.set('$limit', '5000')
	params.set('$order', 'total_kwh DESC')

	const url = `${BASE_URL}?${params.toString()}`
	const response = await fetch(url)
	if (!response.ok) {
		throw new Error(`Erro ao carregar dados do dashboard: ${response.status}`)
	}

	const raw: EnergyRawRecord[] = await response.json()
	return raw.map((r, i) => normalizeRecord(r, i))
}
