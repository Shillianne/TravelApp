import { useEffect } from "react";
import useFetch from "../services/useFetch.ts";
import { useResultContext } from "./ResultContext.tsx";
import { useAirportContext } from "./AirportContext.tsx";
import { fetchResult } from "../services/api.ts";
import { OrbitProgress } from "react-loading-indicators";
import "./ResultScreen.css";

function ResultScreen() {
	const { flight, hotel } = useResultContext();
	const { destAirport, startDate, endDate } = useAirportContext();
	const {
		data,
		loading,
		refetch
	} = useFetch(() => fetchResult(
		destAirport.name,
		hotel.nombre,
		startDate ? startDate.toISOString().slice(0, 10) : "2025-10-30",
		endDate ? endDate.toISOString().slice(0, 10) : "2025-10-31",
		flight,
		hotel
	));

	useEffect(() => {
		const timeoutId = setTimeout(async () => {
			await refetch();
			console.log(data?.output.split("\n"));
		}, 200);

		return () => clearTimeout(timeoutId);
	}, []);
	console.log(`Loading: ${loading}`)

	return (
		<>
			{loading ? (
				<div className="loading-box">
					<p>Searching for flights and hotels...</p>
					<OrbitProgress variant="dotted" color="#9a9a9a" size="medium" text="" textColor="" />
				</div>
			) : (
				<div className="content-box">
					<p className="header">Resumen del viaje</p>
					<p className="response">{data?.output}</p>
				</div>
			)}
		</>
	);
};

export default ResultScreen;
