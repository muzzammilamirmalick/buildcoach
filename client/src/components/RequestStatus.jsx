import LoadingMessage from "./LoadingMessage.jsx";

// Shows the spinner while waiting, or the error if something went wrong.
export default function RequestStatus({ isLoading, errorMessage, loadingText }) {
  if (isLoading) {
    return <LoadingMessage text={loadingText} />;
  }

  if (errorMessage) {
    return <p className="error">{errorMessage}</p>;
  }

  return null;
}
