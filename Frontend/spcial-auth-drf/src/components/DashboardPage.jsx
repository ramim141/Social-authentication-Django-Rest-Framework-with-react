// src/components/DashboardPage.jsx
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
    const { user, logout } = useAuth();

    return (
        <div className="space-y-6">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-2xl font-semibold">Dashboard</h2>
                    <p className="text-sm text-gray-600">Your account overview</p>
                </div>
                {user && (
                    <button
                        onClick={logout}
                        className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
                    >
                        Logout
                    </button>
                )}
            </div>

            <div className="rounded-xl border bg-white p-6">
                {user ? (
                    <div className="space-y-3">
                        <p>
                            <span className="font-medium">Welcome,</span> {user.email}
                        </p>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="rounded-lg border bg-gray-50 p-4">
                                <p className="text-sm text-gray-600">Email</p>
                                <p className="font-medium">{user.email}</p>
                            </div>
                            <div className="rounded-lg border bg-gray-50 p-4">
                                <p className="text-sm text-gray-600">Status</p>
                                <p className="font-medium">Authenticated</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <p>Loading user data...</p>
                )}
            </div>
        </div>
    );
};

export default DashboardPage;