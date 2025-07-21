'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';

const FloatingToolbar = () => {
    return (
        <div className='absolute -bottom-14 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-md border bg-white p-1 shadow-lg'>
            <Button variant='ghost' size='sm'>
                Default
            </Button>
            <Button variant='ghost' size='icon'>
                <Icon name='Palette' size={16} />
            </Button>
            <Button variant='ghost' size='icon'>
                <Icon name='Bold' size={16} />
            </Button>
            <Button variant='ghost' size='icon'>
                <Icon name='Italic' size={16} />
            </Button>
            <Button variant='ghost' size='icon'>
                <Icon name='Underline' size={16} />
            </Button>
            <Button variant='ghost' size='icon'>
                <Icon name='Link' size={16} />
            </Button>
            {/* <Button variant='ghost' size='icon'> */}
            {/*     <Icon name='MoreHorizontal' size={16} /> */}
            {/* </Button> */}
        </div>
    );
};

export { FloatingToolbar };
