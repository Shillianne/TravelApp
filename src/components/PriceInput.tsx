import "./PriceInput.css";

interface PriceProps {
	bound: string;
	value: number;
	setValue: (n: number) => void;
};

function PriceInput({
	bound,
	value,
	setValue
}: PriceProps) {
	return (
		<div className={`${bound}-price-field`}>
			<p className="spacing">{bound.charAt(0).toUpperCase() + bound.slice(1)}</p>
			<input
				type="number"
				className="price-input"
				value={value}
				// @ts-ignore
				onChange={e => setValue(e.target.value)}
			/>
			<p>€</p>
		</div>
	);
};

export default PriceInput;
