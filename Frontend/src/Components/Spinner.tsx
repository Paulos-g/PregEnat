import { LoaderCircle } from "lucide-react";

const Spinner = ({ size = 18, className = "" }) => {
  return (
    <LoaderCircle
      size={size}
      className={`animate-spin ${className}`}
      aria-label="Loading"
    />
  );
};

export default Spinner;
