interface ErrorProps {
	msg: string;
	failed: boolean;
};

function ErrorMessage({
	msg,
	failed
}: ErrorProps) {
	return (
		<p className={`error-text ${failed ? "" : "hidden"}`}>{msg}</p>
	);
};

export default ErrorMessage;
