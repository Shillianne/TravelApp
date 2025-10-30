import { createContext, useContext, ReactNode, useState } from "react";
import { Airport } from "./base.ts";

// @ts-ignore
interface AirportContextType {
	originAirport: typeof Airport | null;
	destAirport: typeof Airport | null;
	startDate: Date | null;
	endDate: Date | null;
	setOriginAirport: (airport: typeof Airport | null) => void;
	setDestAirport: (airport: typeof Airport | null) => void;
	setStartDate: (date: Date | null) => void;
	setEndDate: (date: Date | null) => void;
};

const AirportContext = createContext<AirportContextType>({
	originAirport: null,
	destAirport: null,
	startDate: new Date(),
	endDate: new Date(),
	setOriginAirport: () => {},
	setDestAirport: () => {},
	setStartDate: () => {},
	setEndDate: () => {},
});

export const useAirportContext = () => useContext(AirportContext);

export const AirportContextProvider = ({ children }: { children: ReactNode }) => {
	const [originAirport, setOriginAirport] = useState<typeof Airport | null>(null);
	const [destAirport, setDestAirport] = useState<typeof Airport | null>(null);
	const [startDate, setStartDate] = useState(new Date());
	const [endDate, setEndDate] = useState(new Date());

	return (
		// @ts-ignore
		<AirportContext.Provider value={{ originAirport, destAirport, startDate, endDate, setOriginAirport, setDestAirport, setStartDate, setEndDate }}>
			{children}
		</AirportContext.Provider>
	);
};
