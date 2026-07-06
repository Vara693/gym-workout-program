import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/common/Navbar.jsx";
import Sidebar from "./components/common/Sidebar.jsx";
import LoginPage from "./pages/auth/LoginPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";
import DashboardPage from "./pages/dashboard/DashboardPage.jsx";
import TrainersPage from "./pages/TrainersPage.jsx";
import MembersPage from "./pages/MembersPage.jsx";
import WorkoutPlansPage from "./pages/WorkoutPlansPage.jsx";
import DietPlansPage from "./pages/DietPlansPage.jsx";
import AttendancePage from "./pages/AttendancePage.jsx";
import ProgressPage from "./pages/ProgressPage.jsx";
import FeedbackPage from "./pages/FeedbackPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import ProfilePage from "./pages/auth/ProfilePage.jsx";
import HomePage from "./pages/HomePage.jsx";

export default function App() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-6">
                <Sidebar />
                <main className="min-w-0 flex-1">
                    <Routes>
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/" element={<HomePage />} />

                        <Route element={<ProtectedRoute allow={["admin", "trainer", "member"]} />}>
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/profile" element={<ProfilePage />} />
                            <Route path="/trainers" element={<TrainersPage />} />
                            <Route path="/members" element={<MembersPage />} />
                            <Route path="/workout-plans" element={<WorkoutPlansPage />} />
                            <Route path="/diet-plans" element={<DietPlansPage />} />
                            <Route path="/attendance" element={<AttendancePage />} />
                            <Route path="/progress" element={<ProgressPage />} />
                            <Route path="/feedback" element={<FeedbackPage />} />
                            <Route path="/reports" element={<ReportsPage />} />
                        </Route>
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}

