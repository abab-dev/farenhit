// src/components/participant/LiveParticipantSession.tsx
import React, { useEffect, useState } from 'react';

import { Slide } from '@/types/slide';

import { ParticipantView } from './ParticipantView';
import { Socket } from 'socket.io-client';

interface LiveParticipantSessionProps {
    socket: Socket;
    sessionCode: string;
}

export const LiveParticipantSession: React.FC<LiveParticipantSessionProps> = ({ socket, sessionCode }) => {
    const [currentSlide, setCurrentSlide] = useState<Slide | null>(null);

    useEffect(() => {
        // Emit join event when component mounts
        socket.emit('participant:join', { sessionCode });

        const handleSlideUpdate = (slideData: Slide) => {
            console.log('Received slide update:', slideData);
            setCurrentSlide(slideData);
        };

        socket.on('slide:update', handleSlideUpdate);

        const handleError = (error: { message: string }) => {
            console.error('Server error:', error.message);
            // You could show an error message to the user here
        };

        socket.on('error', handleError);

        // Clean up the listeners when the component unmounts
        return () => {
            socket.off('slide:update', handleSlideUpdate);
            socket.off('error', handleError);
        };
    }, [socket, sessionCode]); // Added sessionCode as dependency

    if (!currentSlide) {
        return (
            <div className='flex h-screen w-screen items-center justify-center bg-gray-900 text-white'>
                <p>Connected! Waiting for the presentation to start...</p>
            </div>
        );
    }

    return (
        <div className='h-screen w-screen'>
            <ParticipantView slide={currentSlide} socket={socket} sessionCode={sessionCode} />
        </div>
    );
};
