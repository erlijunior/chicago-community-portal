/**
 * Traduções PT-BR para termos técnicos do portal de energia
 */

export const translations = {
	// Tipos de edifícios
	buildingTypes: {
		Commercial: 'Comercial',
		Residential: 'Residencial',
		Industrial: 'Industrial',
		Unknown: 'Desconhecido',
		'Multi-Family': 'Multifamiliar',
		'Single Family': 'Unifamiliar',
		Municipal: 'Municipal',
		CHA: 'Habitação Pública',
		'Mixed Use': 'Uso Misto',
		Government: 'Governamental',
		Institutional: 'Institucional',
	} as Record<string, string>,

	// Subtipos de edifícios
	buildingSubtypes: {
		'Multi < 7': 'Multifamiliar < 7',
		'Multi 7+': 'Multifamiliar 7+',
		'Single Family': 'Unifamiliar',
		'N/A': 'N/D',
	} as Record<string, string>,

	// Termos técnicos
	terms: {
		therms: 'therms',
		'census blocks': 'blocos censitários',
		'community areas': 'áreas comunitárias',
		kWh: 'kWh',
		'kWh/registro': 'kWh/registro',
		'therms/hab': 'therms/hab',
	} as Record<string, string>,

	// Labels
	labels: {
		totalRecords: 'Total de Registros',
		totalKwh: 'Eletricidade Total',
		totalTherms: 'Gás Total',
		avgKwhPerBuilding: 'Média por Edifício',
		buildingDistribution: 'Distribuição por Tipo de Edifício',
		energyByArea: 'Energia por Área Comunitária',
		topBuildings: 'Maiores Consumidores',
	} as Record<string, string>,
}

/**
 * Traduz um tipo de edifício
 */
export function translateBuildingType(type: string): string {
	return translations.buildingTypes[type] || type
}

/**
 * Traduz um termo técnico
 */
export function translateTerm(term: string): string {
	return translations.terms[term] || term
}

/**
 * Traduz um subtipo de edifício
 */
export function translateBuildingSubtype(subtype: string): string {
	return translations.buildingSubtypes[subtype] || subtype
}
