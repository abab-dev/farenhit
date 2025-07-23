'use client';

import React, { FormEvent, useState } from 'react';

import { Socket, io } from 'socket.io-client';

interface JoinFormProps {
    onJoinSuccess: (socket: Socket, sessionCode: string) => void;
}

export const JoinForm: React.FC<JoinFormProps> = ({ onJoinSuccess }) => {
    const [sessionCode, setSessionCode] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!sessionCode || isLoading) return;

        setIsLoading(true);
        setError('');

        try {
            const res = await fetch('/api/join-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sessionCode })
            });

            if (!res.ok) {
                const { error } = await res.json();
                throw new Error(error || 'Failed to join session.');
            }

            const { token } = await res.json();

            const wsUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'http://localhost:3001';
            const newSocket = io(wsUrl, { auth: { token } });

            newSocket.on('connect', () => {
                // Once connected, we have what we need. Pass it to the parent.
                onJoinSuccess(newSocket, sessionCode);
            });

            newSocket.on('connect_error', (err) => {
                setError(`Connection Error: ${err.message}`);
                setIsLoading(false);
            });
        } catch (err: any) {
            setError(err.message);
            setIsLoading(false);
        }
    };

    return (
        <div className='flex h-screen w-screen flex-col items-center justify-center bg-gray-100 p-4'>
            <div className='w-full max-w-sm rounded-lg bg-white p-8 shadow-md'>
                <form onSubmit={handleSubmit}>
                    <h1 className='mb-4 text-center text-2xl font-bold text-gray-800'>Join a Presentation</h1>
                    <input
                        type='text'
                        value={sessionCode}
                        onChange={(e) => setSessionCode(e.target.value.toUpperCase())}
                        placeholder='Enter Session Code'
                        className='w-full rounded-md border border-gray-300 p-3 text-center text-lg tracking-widest'
                        disabled={isLoading}
                    />
                    <button
                        type='submit'
                        className='mt-4 w-full rounded-md bg-purple-600 p-3 font-bold text-white hover:bg-purple-700 disabled:opacity-50'
                        disabled={isLoading}>
                        {isLoading ? 'Joining...' : 'Join'}
                    </button>
                    {error && <p className='mt-4 text-center text-sm text-red-500'>{error}</p>}
                </form>
            </div>
        </div>
    );
};
