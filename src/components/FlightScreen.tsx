import SearchBox from "./SearchBox.tsx";
import { useAirportContext } from "./AirportContext.tsx";
import Datepicker from "./Datepicker.tsx";
import FlightSubmit from "./FlightSubmit.tsx";
import "./FlightScreen.css";

function FlightScreen() {
	const { startDate, endDate, setStartDate, setEndDate } = useAirportContext();
	return (
		<>
			<div className="title-container">
				<p className="title">Planea tu viaje perfecto</p>
			</div>
			<div className="box">
				<div className="box">
					<div className="flight-form">
						<SearchBox />
						<Datepicker
							side={"start"}
							date={startDate}
							setDate={setStartDate}
						/>
						<Datepicker
							side={"end"}
							date={endDate}
							setDate={setEndDate}
						/>
					</div>
				</div>
			</div>
			<FlightSubmit
				startDate={startDate}
				endDate={endDate}
			/>
		</>
	);
};

export default FlightScreen;
