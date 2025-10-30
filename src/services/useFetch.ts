import { useState } from "react";

const useFetch = <T>(
	fetchFunction: () => Promise<T>,
) => {
	const [data, setData] = useState<T | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<Error | null>(null);
	console.log("Fetching")

	const fetchData = async () => {
		try {
			setLoading(true);
			setError(null);

			const result = await fetchFunction();
			setData(result);
		} catch (error) {
			setError(error instanceof Error ? error : new Error("An error occurred during data fetching"));
		} finally {
			setLoading(false);
		}
	}

	const reset = () => {
		setData(null);
		setLoading(false);
		setError(null);
	}

	return {data, loading, error, refetch: fetchData, reset};
};

export default useFetch;

