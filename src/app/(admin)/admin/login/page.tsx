'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdminLoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/admin/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: username.trim(),
                    password: password.trim()
                }),
            });

            if (res.ok) {
                // Hard redirect to ensure cookie state is fresh and layout triggers
                window.location.href = '/admin';
            } else {
                const data = await res.json();
                setError(data.error || 'Invalid credentials');
            }
        } catch (err) {
            setError('Connection error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[10000] bg-sand flex items-center justify-center p-4 overflow-y-auto">
            <div className="w-full max-w-md bg-sand-paper p-8 md:p-10 rounded-2xl shadow-card border border-gray-200 flex flex-col gap-8 animate-in my-auto">
                <div className="space-y-1">
                    <h1 className="text-3xl font-semibold text-navy-900 tracking-tight">Primeline</h1>
                    <p className="text-sm text-gray-500">Sign in to manage the website.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div role="alert" className="bg-red-50 text-red-700 p-4 rounded-xl text-sm border border-red-100">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label htmlFor="admin-username" className="block text-sm font-medium text-navy-900">Username</label>
                        <input
                            id="admin-username"
                            type="text"
                            autoComplete="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition text-base"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="admin-password" className="block text-sm font-medium text-navy-900">Password</label>
                        <input
                            id="admin-password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition text-base"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full h-14 bg-navy-900 text-sand-paper rounded-xl font-medium text-base hover:bg-navy-800 transition hover:-translate-y-px active:translate-y-0 active:scale-[0.99] disabled:opacity-50"
                    >
                        {loading ? 'Signing in…' : 'Sign in'}
                    </button>
                </form>

                <p className="text-sm text-gray-500">
                    <Link href="/" className="underline underline-offset-4 hover:text-navy-900">Back to the website</Link>
                </p>
            </div>
        </div>
    );
}
