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
        socket.emit('participant:join', { sessionCode });

        const handleSlideUpdate = (slideData: Slide) => {
            console.log('Received slide update:', slideData);
            setCurrentSlide(slideData);
        };

        socket.on('slide:update', handleSlideUpdate);

        const handleError = (error: { message: string }) => {
            console.error('Server error:', error.message);
        };

        socket.on('error', handleError);

        return () => {
            socket.off('slide:update', handleSlideUpdate);
            socket.off('error', handleError);
        };
    }, [socket, sessionCode]);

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
