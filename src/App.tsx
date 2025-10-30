import { RouteContextProvider } from "./components/RouteContext.tsx";
import { AirportContextProvider } from "./components/AirportContext.tsx";
import { ResultContextProvider } from "./components/ResultContext.tsx";
import Screen from "./Screen.tsx";
import "./App.css";

function App() {
  return (
	  <main className="container">
		<ResultContextProvider>
			<RouteContextProvider>
				<AirportContextProvider>
					<Screen />
				</AirportContextProvider>
			</RouteContextProvider>
		</ResultContextProvider>
	  </main>
  );
}

export default App;
