import { useAuth } from "../../context/AuthContext.jsx";
import Card from "../../components/common/Card.jsx";

export default function ProfilePage() {
	const { user } = useAuth();
    let profile = null;
    try {
        const saved = localStorage.getItem("auth:profile");
        if (saved) profile = JSON.parse(saved);
    } catch {}
	return (
		<div className="space-y-4">
			<Card title="Your Profile">
				<div className="grid max-w-md grid-cols-2 gap-3 text-sm">
					<span className="text-gray-500">Name</span>
                    <span>{user?.name}</span>
					<span className="text-gray-500">Role</span>
					<span className="capitalize">{user?.role}</span>
					<span className="text-gray-500">User ID</span>
					<span>{user?.id}</span>
                    {profile?.email ? (<><span className="text-gray-500">Email</span><span>{profile.email}</span></>) : null}
                    {profile?.phone ? (<><span className="text-gray-500">Phone</span><span>{profile.phone}</span></>) : null}
                    {profile?.gender ? (<><span className="text-gray-500">Gender</span><span>{profile.gender}</span></>) : null}
                    {user?.role === "trainer" ? (
                        <>
                            {profile?.specialization ? (<><span className="text-gray-500">Specialization</span><span>{profile.specialization}</span></>) : null}
                            {profile?.experience_years ? (<><span className="text-gray-500">Experience</span><span>{profile.experience_years} yrs</span></>) : null}
                        </>
                    ) : null}
                    {user?.role === "member" ? (
                        <>
                            {profile?.dob ? (<><span className="text-gray-500">DOB</span><span>{profile.dob}</span></>) : null}
                            {profile?.height_cm ? (<><span className="text-gray-500">Height</span><span>{profile.height_cm} cm</span></>) : null}
                            {profile?.weight_kg ? (<><span className="text-gray-500">Weight</span><span>{profile.weight_kg} kg</span></>) : null}
                            {profile?.goal ? (<><span className="text-gray-500">Goal</span><span className="capitalize">{String(profile.goal).replace("_"," ")}</span></>) : null}
                            {profile?.batch ? (<><span className="text-gray-500">Batch</span><span>{profile.batch}</span></>) : null}
                        </>
                    ) : null}
				</div>
			</Card>
		</div>
	);
}


