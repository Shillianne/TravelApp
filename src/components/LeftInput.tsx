import "./LeftInput.css";
import { useState, useEffect, useRef } from "react";
import useFetch from "../services/useFetch.ts";
import { fetchAirports } from "../services/api.ts";
import RecommendationPanel from "./recommendationPanel.tsx";
import { useAirportContext } from "./AirportContext.tsx";

function LeftInput() {
	const [location, setLocation] = useState<string>("");
	const [updating, setUpdating] = useState<boolean>(false);
	const [showPanel, setShowPanel] = useState<boolean>(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const { originAirport, setOriginAirport } = useAirportContext();

	const {
		data,
		refetch,
		reset
	} = useFetch(() => fetchAirports(location));
	useEffect(() => {
		if (!updating) {
			const timeoutId = setTimeout(async () => {
				console.log("Requesting data")
				await refetch();
				if (location.trim() !== "") {
					setShowPanel(true);
				}
			}, 350);

			return () => clearTimeout(timeoutId);
		}
	}, [location]);

	useEffect(() => {
		if (originAirport) {
			console.log(originAirport)
			setUpdating(true);
			setLocation(originAirport.name);
			reset();
			setShowPanel(false);
			setUpdating(false);
		}
	}, [originAirport]);

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
				setShowPanel(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	const handleInputFocus = () => {
		if (location.trim() !== "" && data && data.length > 0) {
			setShowPanel(true);
		}
	};

	return (
		<div ref={containerRef}>
			<div className="left-input-wrapper">
				<input 
				  type="text" 
				  className="shaped-input" 
				  placeholder="Enter origin location..."
				  value={location}
				  onFocus={handleInputFocus}
				  onChange={e => {
					  if (!updating) {
						  setLocation(e.target.value)
					  }
				  }}
				/>
				<svg className="left-shape-svg" viewBox="0 0 330 56" preserveAspectRatio="none">
					<path className="shape-stroke" d="
						M 8.0,1.5
						L 319.7952919708029,1.5
						C 324.11058394160585,1.5 327.62375912408754,4.417 327.62375912408754,8.0
						C 318.7655474452555,11.148 312.6557299270073,18.27 312.6557299270073,27.695
						C 312.6557299270073,37.12 318.7655474452555,44.742 327.62375912408754,47.89
						C 327.62375912408754,51.473 324.11058394160585,54.391 319.7952919708029,54.391
						L 8.0,54.391
						C 4.417,54.391 1.5,51.473 1.5,47.891
						L 1.5,8.0
						C 1.5,4.417 4.417,1.5 8.0,1.5
						Z"
							fill="none"
							stroke="#FFFBFB"
							stroke-width="2"
							vector-effect="non-scaling-stroke"
						/>
				</svg>
			</div>
			<RecommendationPanel
				data={data}
				setAirport={setOriginAirport}
				showPanel={showPanel}
				side={"left"}
			/>
		</div>
	);
}

export default LeftInput;
