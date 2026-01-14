const SortDropDown = ({ sortType, onSortChange }) => {
  return (
    <select
      className="w-full md:w-1/4 border px-4 py-2 rounded"
      value={sortType}
      onChange={(e) => onSortChange(e.target.value)}
    >
      <option value="">Sort By</option>
      <option value="priceLow">Price: Low → High</option>
      <option value="priceHigh">Price: High → Low</option>
    </select>
  );
};

export default SortDropDown;
