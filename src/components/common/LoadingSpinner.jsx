const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center h-[60vh]">
      <div className="w-12 h-12 border-4 border-t-gray-300 border-green-600 rounded-full animate-spin"></div>
    </div>
  );
};

export default LoadingSpinner;
