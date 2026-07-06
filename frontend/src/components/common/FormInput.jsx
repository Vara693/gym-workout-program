export default function FormInput({ label, type = "text", value, onChange, placeholder, required = false, name }) {
	return (
		<label className="grid gap-1 text-sm">
			<span className="text-gray-600 dark:text-gray-300">{label}</span>
			<input
				className="rounded-md border border-gray-300 bg-white px-3 py-2 outline-none ring-0 focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-900"
				type={type}
				name={name}
				value={value}
				onChange={onChange}
				placeholder={placeholder}
				required={required}
			/>
		</label>
	);
}


