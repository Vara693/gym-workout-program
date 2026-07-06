import Card from "../components/common/Card.jsx";
import Modal from "../components/common/Modal.jsx";
import { useState } from "react";

export default function WorkoutPlansPage() {
    const [open, setOpen] = useState(false);
    return (
        <div className="space-y-4">
            <Card title="Workout Plans" right={<button onClick={() => setOpen(true)} className="rounded bg-indigo-600 px-3 py-1 text-sm text-white">Assign Plan</button>}>
                Workout plans CRUD goes here
            </Card>
            <Modal open={open} onClose={() => setOpen(false)} title="Assign Plan">
                <p className="text-sm text-gray-600 dark:text-gray-300">This would call the `AssignPlan` procedure.</p>
                <div className="mt-3 flex justify-end">
                    <button onClick={() => setOpen(false)} className="rounded bg-indigo-600 px-3 py-1 text-sm text-white">Confirm</button>
                </div>
            </Modal>
        </div>
    );
}


