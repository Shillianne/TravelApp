import "./recommendationPanel.css";
import RecommendationElement from "./recommendationElement.tsx";
import { BaseAirport } from "./base.ts";
import { Airport } from "./base.ts";

interface PanelProps {
	data: Array<typeof BaseAirport> | null;
	setAirport: (airport: typeof Airport) => void;
	showPanel: boolean;
	side: string;
};

function isEmpty(obj: Object) {
  for (const prop in obj) {
	  // @ts-ignore
    if (Object.hasOwn(obj, prop)) {
      return false;
    }
  }

  return true;
}

function RecommendationPanel({
	data,
	setAirport,
	showPanel,
	side,
}: PanelProps) {
	return (
		showPanel && data && data.length > 0 && !isEmpty(data[0]) ? (
			<div className={`recommend-panel ${side}`}>
				<ul>
					{data.map((airport, index) => 
						<li key={index}>
							<RecommendationElement
								name={airport.City}
								country={airport["['Country / Area']"]}
								code={airport["['Airport Code']"]}
								setAirport={setAirport}
							/>
						</li>
					)}
				</ul>
			</div>
		) : (
			<div className="recommend-panel-hidden">
			</div>
		)
	);
};

export default RecommendationPanel;
