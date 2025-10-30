import LeftInput from "./LeftInput.tsx";
import ExchangeButton from "./exchangeButton.tsx";
import RightInput from "./RightInput.tsx";
import "./SearchBox.css";

function SearchBox() {
	return (
		<div className="arange">
			<LeftInput />
			<ExchangeButton />
			<RightInput />
		</div>
	);
};

export default SearchBox;
