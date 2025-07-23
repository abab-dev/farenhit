'use client';

import React, { useState } from 'react';

import { JoinForm } from '@/components/participant/JoinForm';
import { LiveParticipantSession } from '@/components/participant/LiveParticipantSession';

import { Socket } from 'socket.io-client';

const JoinPage = () => {
    const [session, setSession] = useState<{ socket: Socket; sessionCode: string } | null>(null);

    const handleJoinSuccess = (socket: Socket, sessionCode: string) => {
        setSession({ socket, sessionCode });
    };

    return (
        <div>
            {!session ? (
                <JoinForm onJoinSuccess={handleJoinSuccess} />
            ) : (
                <LiveParticipantSession socket={session.socket} sessionCode={session.sessionCode} />
            )}
        </div>
    );
};

export default JoinPage;
