'use client';

import React from 'react';

import dynamic from 'next/dynamic';

// Use Next.js's dynamic import to load your component ONLY on the client-side.
const CreatorDashboard = dynamic(() => import('@/components/creator/CreateDashboard'), {
    ssr: false,
    loading: () => <p>Loading...</p>
});

const DashboardPage: React.FC = () => {
    return <CreatorDashboard />;
};

export default DashboardPage;
