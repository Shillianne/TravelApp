import "./SelectType.css";

interface SelectProps {
	choice: string;
	setChoice: (c: string) => void;
};

function SelectType({
	choice,
	setChoice
}: SelectProps) {
	return (
		<select
			value={choice}
			onChange={e => setChoice(e.target.value)}
		>
			<option value="hotel">
				<div className="opt-container">
					<p className="option-text">Hotel</p>
				</div>
			</option>
			<option value="resort">
				<div className="opt-container">
					<p className="option-text">Resort</p>
				</div>
			</option>
			<option value="motel">
				<div className="opt-container">
					<p className="option-text">Motel</p>
				</div>
			</option>
			<option value="hostal">
				<div className="opt-container">
					<p className="option-text">Hostal</p>
				</div>
			</option>
		</select>
	);
};

export default SelectType;
