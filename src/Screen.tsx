import { useRouteContext } from "./components/RouteContext.tsx";
import FlightScreen from "./components/FlightScreen.tsx";
import HotelScreen from "./components/HotelScreen.tsx";
import ResultScreen from "./components/ResultScreen.tsx";

function Screen() {
	const { screen } = useRouteContext();

	return (
		screen === 0 ? (
			<FlightScreen/>
		) : (
			screen === 1 ? (
				<HotelScreen />
			) : (
				<ResultScreen />
			)
		)
	);
};

export default Screen;
