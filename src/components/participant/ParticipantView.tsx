'use client';

import React from 'react';

import { SlidePhase } from '@/app/present/page';
import { Slide } from '@/types/slide';

import { GenericSlideParticipant } from './GenericSlideParticipant';
import { MultipleChoiceParticipant } from './MultipleChoiceParticipant';
import { QuizMultipleChoiceParticipant } from './QuizMultipleChoiceParticipant';
import { QuizTextResponseParticipant } from './QuizTextResponseParticipant';
import { TextResponseParticipant } from './TextResponseParticipant';
import { Socket } from 'socket.io-client';

interface ParticipantViewProps {
    slide: Slide;
    socket: Socket;
    sessionCode: string;
    phase: SlidePhase;
}

export const ParticipantView: React.FC<ParticipantViewProps> = ({ slide, socket, sessionCode, phase }) => {
    switch (slide.type) {
        case 'multiple-choice':
            return (
                <MultipleChoiceParticipant
                    key={slide.id}
                    slide={slide}
                    socket={socket}
                    sessionCode={sessionCode}
                    phase={phase}
                />
            );
        case 'quiz-multiple-choice':
            return (
                <QuizMultipleChoiceParticipant
                    key={slide.id}
                    slide={slide}
                    socket={socket}
                    sessionCode={sessionCode}
                    phase={phase}
                />
            );

        case 'text-response':
            return (
                <TextResponseParticipant
                    key={slide.id}
                    slide={slide}
                    socket={socket}
                    sessionCode={sessionCode}
                    phase={phase}
                />
            );
        case 'quiz-text-response':
            return (
                <QuizTextResponseParticipant
                    key={slide.id}
                    slide={slide}
                    socket={socket}
                    sessionCode={sessionCode}
                    phase={phase}
                />
            );
        case 'text-content':
        case 'image':
        case 'video':
            return <GenericSlideParticipant key={slide.id} slide={slide} />;

        default:
            return <div className='p-8 text-center'>Unsupported slide type.</div>;
    }
};
