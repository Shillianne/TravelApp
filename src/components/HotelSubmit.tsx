import { useState } from "react";
import ErrorMessage from "./ErrorMessage.tsx";
import { findCountryCode, fetchHotels } from "../services/api.ts";
import { useRouteContext } from "./RouteContext.tsx";
import { useAirportContext } from "./AirportContext.tsx";
import { useResultContext } from "./ResultContext.tsx";

interface HotelProps {
	hotelType: string;
	minPrice: number;
	maxPrice: number;
	adults: number;
};

function HotelSubmit({
	hotelType,
	minPrice,
	maxPrice,
	adults
}: HotelProps) {
	const { setHotel } = useResultContext();
	const { setScreen } = useRouteContext();
	const { destAirport, startDate, endDate } = useAirportContext();
	const [incorrect, setIncorrect] = useState(false);

	const handleSubmit = async () => {
		console.log(hotelType);
		console.log(minPrice);
		console.log(maxPrice);
		console.log(adults);
		const gl = findCountryCode(destAirport.country);
		console.log(gl);
		if (!hotelType || minPrice > maxPrice || adults <= 0 || !gl) {
			setIncorrect(true);
		} else {
			setIncorrect(false);
			const hotel = await fetchHotels(
				`${destAirport.name} ${hotelType}`,
				startDate ? startDate.toISOString().slice(0, 10) : "2025-10-30",
				endDate ? endDate.toISOString().slice(0, 10) : "2025-10-31",
				gl,
				// @ts-ignore
				adults,
				minPrice,
				maxPrice
			);
			setHotel(hotel);
			setScreen(2);
		}
	};

	return (
		<div className="submit-container">
			<button
				className="submit-button"
				onClick={handleSubmit}
			>
				<p className="text">Ver resultados</p>
			</button>
			<ErrorMessage
				msg="Please fill the fields with correct values."
				failed={incorrect}
			/>
		</div>
	);
};

export default HotelSubmit;

