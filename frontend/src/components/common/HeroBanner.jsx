export default function HeroBanner({ title, subtitle, imageUrl, cta }) {
	return (
		<div className="relative overflow-hidden rounded-xl border border-transparent bg-gradient-to-r from-violet-600 via-fuchsia-600 to-rose-500 p-[2px] shadow-lg">
			<div className="relative isolate flex items-stretch gap-6 overflow-hidden rounded-[10px] bg-white p-6 dark:bg-gray-900">
				<div className="z-10 flex flex-1 flex-col justify-center">
					<h2 className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-2xl font-extrabold text-transparent dark:from-white dark:to-gray-300">
						{title}
					</h2>
					<p className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-300">{subtitle}</p>
					{cta ? <div className="mt-4">{cta}</div> : null}
				</div>
				<div className="relative hidden w-72 shrink-0 md:block">
					<img
						src={imageUrl}
						alt="fitness"
						className="absolute inset-0 h-full w-full rounded-md object-cover"
					/>
					<div className="pointer-events-none absolute inset-0 rounded-md bg-gradient-to-l from-white/0 to-white/70 dark:from-gray-900/0 dark:to-gray-900/70" />
				</div>
			</div>
		</div>
	);
}


