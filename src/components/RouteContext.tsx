import { createContext, useContext, ReactNode, useState } from "react";

interface RouteContextType {
	screen: number;
	setScreen: (num: number) => void;
};

const RouteContext = createContext<RouteContextType>({
	screen: 0,
	setScreen: () => {},
});

export const useRouteContext = () => useContext(RouteContext);

export const RouteContextProvider = ({ children }: { children: ReactNode }) => {
	const [screen, setScreen] = useState<number>(0);

	return (
		<RouteContext.Provider value={{ screen, setScreen }}>
			{children}
		</RouteContext.Provider>
	);
};

