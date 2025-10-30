import { useState } from "react";
import ErrorMessage from "./ErrorMessage.tsx";
import { fetchFlights } from "../services/api.ts";
import { useRouteContext } from "./RouteContext.tsx";
import { useAirportContext } from "./AirportContext.tsx";
import { useResultContext } from "./ResultContext.tsx";

interface SubmitProps {
	startDate: Date | null;
	endDate: Date | null;
};

function FlightSubmit({
	startDate,
	endDate
}: SubmitProps) {
	const { setFlight } = useResultContext();
	const { setScreen } = useRouteContext();
	const { originAirport, destAirport } = useAirportContext();
	const [incorrect, setIncorrect] = useState(false);

	const handleSubmit = async () => {
		if (!originAirport || !destAirport) {
			setIncorrect(true);
		} else {
			console.log("Filled")
			const flight = await fetchFlights(
				originAirport.code,
				destAirport.code,
				startDate ? startDate.toISOString().slice(0, 10) : "2025-10-30",
				endDate ? endDate.toISOString().slice(0, 10) : "2025-10-31"
			);
			setFlight(flight);
			setScreen(1);
		}
	};

	return (
		<div className="submit-container">
			<button
				className="submit-button"
				onClick={handleSubmit}
			>
				<p className="text">Buscar vuelos</p>
			</button>
			<ErrorMessage
				msg="Please fill the origin and destination airports"
				failed={incorrect}
			/>
		</div>
	);
};

export default FlightSubmit;
