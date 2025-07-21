// components/ui/icon.tsx
// This is a minimal wrapper. You might have a more comprehensive icon setup with lucide-react.
import React from 'react';

import { cn } from '@/lib/utils';

import { LucideIcon, icons } from 'lucide-react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
    name: keyof typeof icons;
    color?: string;
    size?: number;
}

const Icon: React.FC<IconProps> = ({ name, color, size = 24, className, ...props }) => {
    const LucideIconComponent = icons[name as keyof typeof icons];

    if (!LucideIconComponent) {
        return null;
    }

    return <LucideIconComponent className={cn(className)} color={color} size={size} {...props} />;
};

export { Icon };
