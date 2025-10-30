import ExchangeIcon from "../assets/exchange.svg";
import "./exchangeButton.css";
import { useAirportContext } from "./AirportContext.tsx";

function ExchangeButton() {
	const { originAirport, destAirport, setOriginAirport, setDestAirport } = useAirportContext();
	const invertAirports = () => {
		const temp = originAirport;
		setOriginAirport(destAirport);
		setDestAirport(temp);
	};
	return (
		<div>
			<button
				className="exchange-button"
				onClick={invertAirports}
			>
				<img src={ExchangeIcon}/>
			</button>
		</div>
	);
}

export default ExchangeButton;
