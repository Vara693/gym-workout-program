import { motion, AnimatePresence } from "framer-motion";

export default function Modal({ open, onClose, title, children, footer }) {
	return (
		<AnimatePresence>
			{open ? (
				<motion.div
					className="fixed inset-0 z-50 flex items-center justify-center"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
				>
					<div className="absolute inset-0 bg-black/40" onClick={onClose} />
					<motion.div
						className="relative z-10 w-full max-w-lg rounded-lg border border-gray-200 bg-white p-4 shadow-xl dark:border-gray-800 dark:bg-gray-900"
						initial={{ y: 16, scale: 0.98, opacity: 0 }}
						animate={{ y: 0, scale: 1, opacity: 1 }}
						exit={{ y: 16, scale: 0.98, opacity: 0 }}
						transition={{ type: "spring", stiffness: 300, damping: 24 }}
					>
						<div className="mb-3 flex items-center justify-between">
							<h3 className="text-sm font-semibold">{title}</h3>
							<button onClick={onClose} className="rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-800">✕</button>
						</div>
						<div className="space-y-3">{children}</div>
						{footer ? <div className="mt-4 flex justify-end gap-2">{footer}</div> : null}
					</motion.div>
				</motion.div>
			) : null}
		</AnimatePresence>
	);
}


