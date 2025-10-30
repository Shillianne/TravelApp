import { createContext, useContext, ReactNode, useState } from "react";
import { Hotel } from "./base.ts";
import { Flight } from "./base.ts";

interface ResultContextType {
	flight: typeof Flight | null;
	hotel: typeof Hotel | null;
	setFlight: (f: typeof Flight | null) => void;
	setHotel: (h: typeof Hotel | null) => void;
};

const ResultContext = createContext<ResultContextType>({
	flight: null,
	hotel: null,
	setFlight: () => {},
	setHotel: () => {},
});

export const useResultContext = () => useContext(ResultContext);

export const ResultContextProvider = ({ children }: { children: ReactNode }) => {
	const [flight, setFlight] = useState<typeof Flight | null>(null);
	const [hotel, setHotel] = useState<typeof Hotel | null>(null);

	return (
		<ResultContext.Provider value={{ flight, hotel, setFlight, setHotel }}>
			{children}
		</ResultContext.Provider>
	);
};


