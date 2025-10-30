import DatePicker from "react-datepicker";
import CalendarIcon from "../assets/calendar.svg";
import "react-datepicker/dist/react-datepicker.css";
import "./Datepicker.css";

interface DateProps {
	side: string;
	date: Date | null,
	setDate: (d: Date | null) => void;
};

function Datepicker({
	side,
	date,
	setDate
}: DateProps) {
	return (
		<div className={`${side}-date-field`}>
			<label className="date-label">
				<img className="calendar-icon" src={CalendarIcon} />
				<DatePicker
					wrapperClassName="datepicker"
					selected={date}
					onChange={(newDate) => setDate(newDate)}
					dateFormat="yyyy-MM-dd"
				/>
			</label>
		</div>
	);
};

export default Datepicker;
