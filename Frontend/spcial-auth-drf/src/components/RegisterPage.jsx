// src/components/RegisterPage.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import axiosClient from '../api/axiosClient';

const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setSubmitting(true);
        try {
            await register(email, password);
            navigate('/dashboard');
        } catch (error) {
            console.error('Registration failed:', error);
            setErrorMsg('Unable to create account.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            const response = await axiosClient.post('/api/auth/google/token/', {
                id_token: credentialResponse.credential,
            });
            localStorage.setItem('access_token', response.data.access_token);
            window.location.href = '/dashboard';
        } catch (error) {
            console.error('Google register/login failed:', error);
            setErrorMsg('Google sign-in failed.');
        }
    };

    const handleGitHubLogin = () => {
        window.location.href = `${import.meta.env.VITE_API_BASE_URL}/api/auth/github/login/`;
    };

    return (
        <div className="flex min-h-[70vh] items-center justify-center">
            <div className="w-full max-w-md rounded-xl border bg-white p-6 shadow-sm">
                <h2 className="mb-6 text-center text-2xl font-semibold">Create your account</h2>
                {errorMsg && (
                    <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                        {errorMsg}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="mb-1 block text-sm font-medium">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="mb-1 block text-sm font-medium">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60"
                    >
                        {submitting ? 'Creating…' : 'Create account'}
                    </button>
                </form>

                <div className="my-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-gray-200" />
                    <span className="text-xs text-gray-500">OR</span>
                    <div className="h-px flex-1 bg-gray-200" />
                </div>

                <div className="space-y-3">
                    <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => setErrorMsg('Google sign-in failed.')} />
                    <button
                        onClick={handleGitHubLogin}
                        className="w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50"
                    >
                        Continue with GitHub
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;