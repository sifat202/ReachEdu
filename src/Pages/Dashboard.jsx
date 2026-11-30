import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import Api from '../Api/Api';
import { AuthContext } from '../Auth/AuthContext';

const Dashboard = () => {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    // Upgrade modal state
    const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);
    const [phone, setPhone] = useState('');
    const [qualification, setQualification] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', text: string }

    const { user, logOut } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user?.email) {
            setLoading(false);
            return;
        }

        const fetchUserData = async () => {
            try {
                const res = await Api.get(`/getuser/${user.email}`);
                setUserData(res.data);
            } catch (err) {
                console.error('Failed to load user profile:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, [user?.email]);

    const handleLogout = async () => {
        try {
            await logOut();
            navigate('/');
        } catch (err) {
            console.error('Log out failed:', err);
        }
    };

    const openUpgradeModal = () => {
        setFeedback(null);
        setPhone(userData?.phone || '');
        setQualification(userData?.qualification || '');
        setIsUpgradeOpen(true);
    };

    const handleUpgradeSubmit = async (e) => {
        e.preventDefault();
        const targetEmail = userData?.email || user?.email;

        if (!targetEmail) {
            setFeedback({ type: 'error', text: 'User email is missing.' });
            return;
        }

        if (!phone.trim() || !qualification.trim()) {
            setFeedback({
                type: 'error',
                text: 'Please provide both a phone number and education qualification.',
            });
            return;
        }

        setSubmitting(true);
        setFeedback(null);

        try {
            const payload = {
                phone: phone.trim(),
                qualification: qualification.trim(),
                role: 'teacher',
            };

            const res = await Api.put(`/upgrade/${encodeURIComponent(targetEmail)}`, payload);

            setUserData((prev) => ({
                ...prev,
                ...payload,
                ...(res.data?.user || res.data || {}),
                role: 'teacher',
            }));

            setFeedback({
                type: 'success',
                text: 'Your role has been updated to teacher!',
            });

            setTimeout(() => {
                setIsUpgradeOpen(false);
            }, 900);
        } catch (err) {
            console.error('Upgrade failed:', err);
            setFeedback({
                type: 'error',
                text: err.response?.data?.message || 'Could not complete request. Try again.',
            });
        } finally {
            setSubmitting(false);
        }
    };

    const displayName = userData?.name || user?.displayName || 'Student';
    const displayEmail = userData?.email || user?.email || 'No email available';
    const displayPhoto =
        userData?.photo ||
        user?.photoURL ||
        'https://ui-avatars.com/api/?name=' + encodeURIComponent(displayName);
    const displayRole = userData?.role || 'student';

    return (
        <div className="min-h-screen bg-base-200 px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-6xl space-y-6">
                {/* Top Profile & Action Buttons Section */}
                <div className="card bg-base-100 shadow-md">
                    <div className="card-body flex flex-col items-center justify-between gap-6 sm:flex-row">
                        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                            <div className="avatar">
                                <div className="w-20 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                                    <img
                                        src={displayPhoto}
                                        alt={displayName}
                                        referrerPolicy="no-referrer"
                                    />
                                </div>
                            </div>

                            {loading ? (
                                <div className="space-y-2">
                                    <div className="skeleton h-6 w-40"></div>
                                    <div className="skeleton h-4 w-52"></div>
                                    <div className="skeleton h-5 w-20"></div>
                                </div>
                            ) : (
                                <div className="space-y-1">
                                    <h1 className="text-2xl font-bold">{displayName}</h1>
                                    <p className="text-sm text-base-content/70">{displayEmail}</p>
                                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1 sm:justify-start">
                                        <span className="badge badge-primary badge-outline capitalize">
                                            {displayRole}
                                        </span>
                                        {userData?.phone && (
                                            <span className="badge badge-ghost">{userData.phone}</span>
                                        )}
                                        {userData?.qualification && (
                                            <span className="badge badge-ghost">
                                                {userData.qualification}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Action Buttons: Green Teacher Upgrade on the left, Logout on the right */}
                        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
                            {displayRole !== 'teacher' && (
                                <button
                                    type="button"
                                    onClick={openUpgradeModal}
                                    className="btn btn-outline border-emerald-600 text-emerald-700 hover:border-emerald-700 hover:bg-emerald-600 hover:text-white dark:border-emerald-500 dark:text-emerald-400 dark:hover:bg-emerald-600 dark:hover:text-white"
                                >
                                    Become a Teacher
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="btn btn-outline btn-error"
                            >
                                Log out
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content Placeholder Section */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Primary Info Area */}
                    <div className="card bg-base-100 shadow-md lg:col-span-2">
                        <div className="card-body">
                            <h2 className="card-title text-lg">Overview</h2>
                            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-base-300 p-8 text-center">
                                <p className="text-base font-medium text-base-content/70">
                                    Main dashboard content goes here
                                </p>
                                <p className="mt-1 text-sm text-base-content/50">
                                    Courses, progress, or activity details will appear in this area.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Side Info Area */}
                    <div className="card bg-base-100 shadow-md">
                        <div className="card-body">
                            <h2 className="card-title text-lg">Quick Info</h2>
                            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-base-300 p-6 text-center">
                                <p className="text-base font-medium text-base-content/70">
                                    Sidebar placeholder
                                </p>
                                <p className="mt-1 text-sm text-base-content/50">
                                    Stats, announcements, or extra details can go here later.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Upgrade to Teacher Popup Modal */}
            {isUpgradeOpen && (
                <div className="modal modal-open">
                    <div className="modal-box max-w-md">
                        <h3 className="text-lg font-bold">Upgrade to Teacher</h3>
                        <p className="mt-1 text-sm text-base-content/70">
                            Enter your contact number and education qualification to update your role
                            to <span className="font-semibold text-emerald-600">teacher</span>.
                        </p>

                        <form onSubmit={handleUpgradeSubmit} className="mt-4 space-y-4">
                            <div className="form-control w-full">
                                <label className="label">
                                    <span className="label-text font-medium">Phone Number</span>
                                </label>
                                <input
                                    type="tel"
                                    placeholder="+880 1XXX-XXXXXX"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="input input-bordered w-full"
                                    required
                                />
                            </div>

                            <div className="form-control w-full">
                                <label className="label">
                                    <span className="label-text font-medium">
                                        Education Qualification
                                    </span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g., B.Sc. in Computer Science"
                                    value={qualification}
                                    onChange={(e) => setQualification(e.target.value)}
                                    className="input input-bordered w-full"
                                    required
                                />
                            </div>

                            {feedback && (
                                <div
                                    role="alert"
                                    className={`alert text-sm ${
                                        feedback.type === 'success'
                                            ? 'alert-success'
                                            : 'alert-error'
                                    }`}
                                >
                                    <span>{feedback.text}</span>
                                </div>
                            )}

                            <div className="modal-action">
                                <button
                                    type="button"
                                    onClick={() => setIsUpgradeOpen(false)}
                                    className="btn btn-ghost"
                                    disabled={submitting}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="btn border-emerald-600 bg-emerald-600 text-white hover:border-emerald-700 hover:bg-emerald-700"
                                >
                                    {submitting ? 'Submitting...' : 'Submit Request'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div
                        className="modal-backdrop"
                        onClick={() => !submitting && setIsUpgradeOpen(false)}
                    ></div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;