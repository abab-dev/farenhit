// components/ui/icon.tsx
import React from 'react';

import { cn } from '@/lib/utils';

import { LucideIcon } from 'lucide-react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
    name: string;
    color?: string;
    size?: number;
}

const Icon: React.FC<IconProps> = ({ name, color, size = 24, className, ...props }) => {
    const [IconComponent, setIconComponent] = React.useState<LucideIcon | null>(null);

    React.useEffect(() => {
        const loadIcon = async () => {
            try {
                const iconModule = await import('lucide-react');
                const icon = iconModule[name as keyof typeof iconModule] as LucideIcon;
                setIconComponent(() => icon);
            } catch (error) {
                console.warn(`Icon "${name}" not found`);
                setIconComponent(null);
            }
        };

        loadIcon();
    }, [name]);

    if (!IconComponent) {
        return null;
    }

    return <IconComponent className={cn(className)} color={color} size={size} {...props} />;
};

export { Icon };
