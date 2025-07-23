import { NextResponse } from 'next/server';

import jwt from 'jsonwebtoken';

export async function POST(request: Request) {
    const { sessionCode } = await request.json();

    if (!sessionCode) {
        return NextResponse.json({ error: 'Session code is required.' }, { status: 400 });
    }

    const websocketUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'localhost:3001';
    if (!websocketUrl) {
        console.error('FATAL: NEXT_PUBLIC_WEBSOCKET_URL is not defined in environment variables.');

        return NextResponse.json({ error: 'Server configuration error.' }, { status: 500 });
    }
    const res = await fetch(`${websocketUrl}/api/session-status/${sessionCode}`);

    if (!res.ok) {
        return NextResponse.json({ error: 'Invalid session code.' }, { status: 404 });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not defined in environment variables.');
    }

    const token = jwt.sign({ role: 'participant', sessionId: sessionCode }, secret, { expiresIn: '5m' });

    return NextResponse.json({ token });
}
