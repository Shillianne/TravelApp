import "./recommendationElement.css";
import FlightIcon from "../assets/flight.svg";
import { Airport } from "./base.ts";

interface ElementProps {
	name: string;
	country: string;
	code: string;
	setAirport: (airport: typeof Airport) => void;
};

function RecommendationElement({
	name,
	country,
	code,
	setAirport
}: ElementProps) {
	const handlePress = () => {
		setAirport({
			name: name,
			country: country,
			code: code
		});
	};
	return (
		<button
			className="recommended-button"
			onClick={handlePress}
			title=""
		>
			<div className="button-row">
				<img className="icon-container" src={FlightIcon} />
				<div className="button-col">
					<div className="button-row name-container">
						<p className="airport-name">{name}</p>
					</div>
					<div className="button-row airport-extra">
						<p>{country}</p>
						<p className="airport-code">{code}</p>
					</div>
				</div>
			</div>
		</button>
	);
}

export default RecommendationElement;
