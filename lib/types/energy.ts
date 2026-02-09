// Tipos de domínio para o dataset de Uso de Energia de Chicago 2010

/** Registro bruto da API SODA */
export interface EnergyRawRecord {
	community_area_name?: string
	census_block?: string
	building_type?: string
	building_subtype?: string
	kwh_january_2010?: string
	kwh_february_2010?: string
	kwh_march_2010?: string
	kwh_april_2010?: string
	kwh_may_2010?: string
	kwh_june_2010?: string
	kwh_july_2010?: string
	kwh_august_2010?: string
	kwh_september_2010?: string
	kwh_october_2010?: string
	kwh_november_2010?: string
	kwh_december_2010?: string
	total_kwh?: string
	electricity_accounts?: string
	zero_kwh_accounts?: string
	therm_january_2010?: string
	therm_february_2010?: string
	therm_march_2010?: string
	therm_april_2010?: string
	therm_may_2010?: string
	therm_june_2010?: string
	therm_july_2010?: string
	therm_august_2010?: string
	therm_september_2010?: string
	therm_october_2010?: string
	therm_november_2010?: string
	therm_december_2010?: string
	total_therms?: string
	gas_accounts?: string
	kwh_total_sqft?: string
	therms_total_sqft?: string
	total_population?: string
	total_units?: string
	average_stories?: string
	average_building_age?: string
	average_hdd?: string
	average_cdd?: string
	occupied_units?: string
	occupied_units_percentage?: string
	renter_occupied_housing_units?: string
}

/** Registro de energia normalizado usado em toda a aplicação */
export interface EnergyRecord {
	id: string
	communityArea: string
	censusBlock: string
	buildingType: string
	buildingSubtype: string
	monthlyKwh: number[]
	totalKwh: number
	electricityAccounts: number
	zeroKwhAccounts: number
	monthlyTherms: number[]
	totalTherms: number
	gasAccounts: number
	kwhPerSqft: number
	thermsPerSqft: number
	totalPopulation: number
	totalUnits: number
	averageStories: number
	averageBuildingAge: number
	averageHdd: number
	averageCdd: number
	occupiedUnits: number
	occupiedUnitsPercentage: number
	renterOccupiedUnits: number
}

/** Filtros para a página de listagem */
export interface EnergyFilters {
	search: string
	buildingType: string
	buildingSubtype: string
	communityArea: string
	sortField: string
	sortDir: 'asc' | 'desc'
	limit: number
	offset: number
}

/** Dados de resumo KPI */
export interface EnergySummary {
	totalRecords: number
	totalKwh: number
	totalTherms: number
	avgKwhPerBuilding: number
	avgThermsPerBuilding: number
}

/** Distribuição por tipo de edifício para gráficos */
export interface BuildingTypeGroup {
	buildingType: string
	count: number
	totalKwh: number
	totalTherms: number
	avgKwh: number
	avgTherms: number
}

export const MONTHS = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'May',
	'Jun',
	'Jul',
	'Aug',
	'Sep',
	'Oct',
	'Nov',
	'Dec',
] as const
