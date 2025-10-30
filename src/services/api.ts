import data from "../assets/google-countries.json" assert { type: "json" };
import { BaseAirport } from "../components/base";
import { Flight } from "../components/base";
import { Hotel } from "../components/base";

export const fetchAirports = async (value: string): Promise<Array<typeof BaseAirport>> => {
	if (value === "") {
		return [];
	}
	console.log("Requesting")
	console.log("Test")
	const endpoint = "https://n8n.valxya.com/webhook/862cf560-f49c-4148-9f52-b8e84cd4ebdf";
	console.log("Help")

	const response = await fetch(endpoint, {
		method: "POST",
		body: JSON.stringify({
			Valor: value
		}),
		headers: {
			"Content-Type": "application/json"
		}
	});
	console.log("Requested")

	if (!response.ok) {
		throw new Error(`Failed to get airports: ${response.statusText}`);
	}
	const data = await response.json();
	console.log(data);
	return data;
};

export const fetchFlights = async (
	originCode: string,
	destCode: string,
	startDate: string,
	endDate: string
) => {
	const endpoint = "https://n8n.valxya.com/webhook/85378649-be74-4b76-a041-4c79990ae278?valor=2";

	console.log("Fetching flights...")
	const response = await fetch(endpoint, {
		method: "POST",
		body: JSON.stringify({
			"origin": originCode,
			"dest": destCode,
			"outbound_date": startDate,
			"inbound_date": endDate,
		}),
		headers: {
			"Content-Type": "application/json"
		}
	});

	if (!response.ok) {
		throw new Error(`Failed to fetch flights: ${response.statusText}`);
	}
	const data = await response.json();
	console.log("Flights");
	console.log(data);
	return data;
};

export const findCountryCode = (country: string) => {
	for (const pair of data) {
		if (pair.country_name == country) {
			return pair.country_code;
		}
	}
	return "";
};

export const fetchHotels = async (
	query: string,
	checkin: string,
	checkout: string,
	gl: string,
	adults: string,
	minPrice: string,
	maxPrice: string
) => {
	const endpoint = "https://n8n.valxya.com/webhook/6ec794a6-ae30-452b-b571-882a7a8143a8";

	const response = await fetch(endpoint, {
		method: "POST",
		body: JSON.stringify({
			q: query,
			check_in_date: checkin,
			check_out_date: checkout,
			gl: gl,
			adults: adults,
			min_price: minPrice,
			max_price: maxPrice
		}),
		headers: {
			"Content-Type": "application/json"
		}
	});

	if (!response.ok) {
		throw new Error(`Faile to fetch hotels: ${response.statusText}`);
	}

	const data = await response.json();
	console.log(data);
	return data;
};

export const fetchResult = async (
	airport_name: string,
	hotel_name: string,
	checkin: string,
	checkout: string,
	flight: typeof Flight,
	hotel: typeof Hotel
) => {
	const endpoint = "https://n8n.valxya.com/webhook/5dc381d5-14b5-4337-b639-a35c62d8c8a2";

	const response = await fetch(endpoint, {
		method: "POST",
		body: JSON.stringify({
			city_airport: airport_name,
			nombre_hotel: hotel_name,
			fecha_ida: checkin,
			fecha_regreso: checkout,
			flight: flight,
			hotel: hotel
		}),
		headers: {
			"Content-Type": "application/json"
		}
	});
	
	if (!response.ok) {
		throw new Error(`Failed to fetch result: ${response.statusText}`);
	}

	const data = await response.json();
	console.log(data);
	return data;
};
