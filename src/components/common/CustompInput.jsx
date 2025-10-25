const CustomInput = ({ label, type = "text", name, value, onChange, onBlur, error }) => {
  return (
    <div className="flex flex-col mb-4 w-full">
      <label
        htmlFor={name}
        className="block text-sm font-semibold font-monstrat text-textPrimary mb-1"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`w-full px-3 py-2 sm:px-4  border border-accentSecondary rounded-lg focus:outline-none focus:ring-2 focus:ring-textPrimary font-monstrat text-sm font-medium
          ${error ? "border-red-500 border-2 focus:ring-0" : "border-accentPrimary focus:ring-2 focus:ring-textPrimary"}
        `}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default CustomInput;
