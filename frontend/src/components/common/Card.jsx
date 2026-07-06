export default function Card({ title, right, children }) {
	return (
		<div className="rounded-xl border border-transparent bg-gradient-to-br from-gray-100 to-white p-[1px] shadow-sm dark:from-gray-800 dark:to-gray-900">
			<div className="rounded-[11px] border border-gray-100 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
			{title || right ? (
				<div className="mb-3 flex items-center justify-between">
					{title ? <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{title}</h3> : <div />}
					{right}
				</div>
			) : null}
			{children}
			</div>
		</div>
	);
}


