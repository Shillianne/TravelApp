import { useState } from "react";
import SelectType from "./SelectType.tsx";
import PeopleIcon from "../assets/people.svg";
import PriceInput from "./PriceInput.tsx";
import HotelSubmit from "./HotelSubmit.tsx";
import "./HotelScreen.css";

function HotelScreen() {
	const [selected, setSelected] = useState("hotel");
	const [minPrice, setMinPrice] = useState(10);
	const [maxPrice, setMaxPrice] = useState(1000);
	const [adults, setAdults] = useState(1);
	return (
		<>
			<div className="title-container">
				<p className="hotels-title">Filtra los hoteles</p>
			</div>
			<div className="box">
				<div className="hotels-form">
					<SelectType
						choice={selected}
						setChoice={setSelected}
					/>
					<PriceInput
						bound="min"
						value={minPrice}
						setValue={setMinPrice}
					/>
					<PriceInput
						bound="max"
						value={maxPrice}
						setValue={setMaxPrice}
					/>
					<div className="adults-box">
						<img src={PeopleIcon} className="people-icon"/>
						<input
							type="number"
							className="people-input"
							min="1"
							max="20"
							value={adults}
							// @ts-ignore
							onChange={e => setAdults(e.target.value)}
						/>
						<p>{adults == 1 ? "Adult" : "Adults"}</p>
					</div>
				</div>
			</div>
			<HotelSubmit
				hotelType={selected}
				minPrice={minPrice}
				maxPrice={maxPrice}
				adults={adults}
			/>
		</>
	);
};

export default HotelScreen;
