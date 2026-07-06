import { useState } from "react";
import FormInput from "../../components/common/FormInput.jsx";
import api from "../../services/api.js";

export default function RegisterPage() {
	const [role, setRole] = useState("member");
	const [form, setForm] = useState({
		name: "",
		email: "",
		password: "",
		age: "",
		gender: "O",
		specialization: "",
		experience_years: "",
		phone: "",
		dob: "",
		height_cm: "",
		weight_kg: "",
		goal: "fitness",
		batch: "",
	});
	const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

	const onSubmit = async (e) => {
		e.preventDefault();
		if (!form.name || !form.email || !form.password) {
			alert("Please complete name, email and password");
			return;
		}
        const payload = { role, email: form.email, password: form.password, name: form.name };
        if (role === "trainer") {
            Object.assign(payload, {
                age: form.age || null,
                gender: form.gender || "O",
                specialization: form.specialization || null,
                experience_years: form.experience_years || 0,
                phone: form.phone || null,
            });
        } else if (role === "member") {
            Object.assign(payload, {
                dob: form.dob || null,
                gender: form.gender || "O",
                phone: form.phone || null,
                height_cm: form.height_cm || null,
                weight_kg: form.weight_kg || null,
                goal: form.goal || "fitness",
                batch: form.batch || null,
            });
        }
        try {
            await api.post('/auth/register', payload);
            alert('Registered! Please login now.');
        } catch (e) {
            let msg = 'Registration failed';
            if (e.response?.data?.error) {
                msg = e.response.data.error;
            } else if (e.message === 'Network Error' || e.code === 'ECONNREFUSED') {
                msg = 'Cannot connect to server. Is the backend running on port 4000?';
            } else if (e.message) {
                msg = e.message;
            }
            console.error('Registration error:', e);
            alert(msg);
        }
	};

    return (
        <div className="mx-auto grid max-w-4xl grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            <div className="relative hidden overflow-hidden rounded-xl md:block">
                <img
                    src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1200&auto=format&fit=crop"
                    alt="weights"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-600/50 to-rose-500/40" />
            </div>
            <div>
                <h2 className="mb-2 bg-gradient-to-r from-fuchsia-600 to-rose-500 bg-clip-text text-2xl font-extrabold text-transparent">Create account</h2>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">Join the program and start tracking progress.</p>
                <form onSubmit={onSubmit} className="grid gap-3">
                    <label className="grid gap-1 text-sm">
                        <span className="text-gray-600 dark:text-gray-300">Role</span>
                        <select className="rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900" value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="admin">Admin</option>
                            <option value="trainer">Trainer</option>
                            <option value="member">Member</option>
                        </select>
                    </label>
                    <FormInput label="Name" value={form.name} onChange={update("name")} required />
                    <FormInput label="Email" type="email" value={form.email} onChange={update("email")} required />
                    <FormInput label="Password" type="password" value={form.password} onChange={update("password")} required />
                    {role === "trainer" ? (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <FormInput label="Age" type="number" value={form.age} onChange={update("age")} />
                            <label className="grid gap-1 text-sm">
                                <span className="text-gray-600 dark:text-gray-300">Gender</span>
                                <select className="rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900" value={form.gender} onChange={update("gender")}>
                                    <option value="M">Male</option>
                                    <option value="F">Female</option>
                                    <option value="O">Other</option>
                                </select>
                            </label>
                            <FormInput label="Specialization" value={form.specialization} onChange={update("specialization")} />
                            <FormInput label="Experience (years)" type="number" value={form.experience_years} onChange={update("experience_years")} />
                            <FormInput label="Phone" value={form.phone} onChange={update("phone")} />
                        </div>
                    ) : null}
                    {role === "member" ? (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <FormInput label="Date of Birth" type="date" value={form.dob} onChange={update("dob")} />
                            <label className="grid gap-1 text-sm">
                                <span className="text-gray-600 dark:text-gray-300">Gender</span>
                                <select className="rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900" value={form.gender} onChange={update("gender")}>
                                    <option value="M">Male</option>
                                    <option value="F">Female</option>
                                    <option value="O">Other</option>
                                </select>
                            </label>
                            <FormInput label="Phone" value={form.phone} onChange={update("phone")} />
                            <FormInput label="Height (cm)" type="number" value={form.height_cm} onChange={update("height_cm")} />
                            <FormInput label="Weight (kg)" type="number" value={form.weight_kg} onChange={update("weight_kg")} />
                            <label className="grid gap-1 text-sm">
                                <span className="text-gray-600 dark:text-gray-300">Goal</span>
                                <select className="rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900" value={form.goal} onChange={update("goal")}>
                                    <option value="weight_loss">Weight Loss</option>
                                    <option value="weight_gain">Weight Gain</option>
                                    <option value="muscle_build">Muscle Build</option>
                                    <option value="fitness">Fitness</option>
                                </select>
                            </label>
                            <FormInput label="Batch" value={form.batch} onChange={update("batch")} />
                        </div>
                    ) : null}
                    <button type="submit" className="rounded-md bg-gradient-to-r from-fuchsia-600 to-rose-500 px-4 py-2 font-medium text-white shadow hover:opacity-90">Register</button>
                </form>
            </div>
        </div>
    );
}


