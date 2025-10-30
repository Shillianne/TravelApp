interface BaseAirport {
	City: string;
	Region: string;
	"['Country / Area']": string;
	"['Airport Code']": string;
};

interface Airport {
	name: string;
	country: string;
	code: string;
};

interface Tramo {
	origen_tramo: string;
	destino_tramo: string;
	salida: string;
	llegada: string;
	aerolinea: string;
	num_vuelo: string;
	avion: string;
	clase: string;
	espacio_asiento: string;
	servicios: Array<string>;
};

interface Flight {
	precio: number;
	moneda: string;
	origen_general: string;
	destino_general: string;
	duracion_total_minutos: number;
	escalas: number;
	aerolinea_logo_principal: string;
	tramos: Array<Tramo>;
};

interface Hotel {
	nombre: string;
	tipo: string;
	estrellas: number;
	precio_noche_num: number;
	moneda: string;
	rating: number;
	numero_reviews: number;
	check_in: string;
	check_out: string;
	ubicacion_gps: Object;
	servicios_principales: Array<string>;
};

// @ts-ignore
export const BaseAirport;
// @ts-ignore
export const Airport;
// @ts-ignore
export const Flight;
// @ts-ignore
export const Hotel;
