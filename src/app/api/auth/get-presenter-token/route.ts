import { NextResponse } from 'next/server';

import jwt from 'jsonwebtoken';

export async function GET(request: Request) {
    const userId = 'user-12345';
    const isPresenter = true;

    if (!isPresenter) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not defined in environment variables.');
    }

    const token = jwt.sign({ userId: userId, role: 'presenter' }, secret, { expiresIn: '24h' });

    return NextResponse.json({ token });
}
