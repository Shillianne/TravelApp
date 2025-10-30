import "./RightInput.css";
import { useState, useEffect, useRef } from "react";
import useFetch from "../services/useFetch.ts";
import { fetchAirports } from "../services/api.ts";
import RecommendationPanel from "./recommendationPanel.tsx";
import { useAirportContext } from "./AirportContext.tsx";

function RightInput() {
	const [location, setLocation] = useState<string>("");
	const [updating, setUpdating] = useState<boolean>(false);
	const [showPanel, setShowPanel] = useState<boolean>(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const { destAirport, setDestAirport } = useAirportContext();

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
		if (destAirport) {
			console.log(destAirport)
			setUpdating(true);
			setLocation(destAirport.name);
			reset();
			setShowPanel(false);
			setUpdating(false);
		}
	}, [destAirport]);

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
			<div className="right-input-wrapper">
				<input 
				  type="text" 
				  className="right-input" 
				  placeholder="Enter destination location..."
				  value={location}
				  onFocus={handleInputFocus}
				  onChange={e => {
					  if (!updating) {
						  setLocation(e.target.value)
					  }
				  }}
				/>
				<div className="test">
					<svg className="right-shape-svg" viewBox="0 0 274 56" preserveAspectRatio="none">
						<path className="shape-stroke" d="
							M 266.0,1.5
							L 8.473000000000013,1.5
							C 4.889999999999986,1.5 1.9730000000000132,4.417 1.9730000000000132,8.0
							C 9.327999999999975,11.148 14.40100000000001,18.27 14.40100000000001,27.695
							C 14.40100000000001,37.12 9.327999999999975,44.742 1.9730000000000132,47.89
							C 1.9730000000000132,51.473 4.889999999999986,54.391 8.473000000000013,54.391
							L 266.0,54.391
							C 269.583,54.391 272.5,51.473 272.5,47.891
							L 272.5,8.0
							C 272.5,4.417 269.583,1.5 266.0,1.5
							Z"
								fill="none"
								stroke="#FFFBFB"
								stroke-width="2"
								vector-effect="non-scaling-stroke"
							/>
					</svg>
				</div>
			</div>
			<RecommendationPanel
				data={data}
				setAirport={setDestAirport}
				showPanel={showPanel}
				side={"right"}
			/>
		</div>
	);
}

export default RightInput;

