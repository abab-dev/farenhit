//
// src/app/present/page.tsx
//

'use client';

import React, { useCallback, useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import { ImagePresenter } from '@/components/presentation/ImagePresenter';
import { MultipleChoicePresenter } from '@/components/presentation/MultipleChoicePresenter';
import { QuizMultipleChoicePresenter } from '@/components/presentation/QuizMultipleChoicePresenter';
import { QuizTextResponsePresenter } from '@/components/presentation/QuizTextResponsePresenter';
import { TextContentPresenter } from '@/components/presentation/TextContentPresenter';
import { TextResponsePresenter } from '@/components/presentation/TextResponsePresenter';
import { VideoPresenter } from '@/components/presentation/VideoPresenter';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Slide } from '@/types/slide';

import { ArrowLeft, ArrowRight, Expand, Shrink } from 'lucide-react';
import { Socket, io } from 'socket.io-client';

//
// src/app/present/page.tsx
//

//
// src/app/present/page.tsx
//

const LOCAL_STORAGE_KEY = 'farenhit-presentation-data';

export type SlidePhase = 'INSTRUCTIONS' | 'GET_READY' | 'INTERACTION' | 'RESULTS';

const PresentationPage = () => {
    const [slides, setSlides] = useState<Slide[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [socket, setSocket] = useState<Socket | null>(null);
    const [sessionCode, setSessionCode] = useState<string | null>(null);

    const [liveResults, setLiveResults] = useState<any>({});
    const [currentSlidePhase, setCurrentSlidePhase] = useState<SlidePhase>('INSTRUCTIONS');
    const [timeLeft, setTimeLeft] = useState<number | null>(null);
    const [bufferTimeLeft, setBufferTimeLeft] = useState<number | null>(null);
    const router = useRouter();

    const currentSlide = slides[currentIndex];
    const isQuiz = currentSlide?.type.startsWith('quiz-');

    const changePhase = useCallback(
        (newPhase: SlidePhase) => {
            setCurrentSlidePhase(newPhase);
            if (socket && sessionCode) {
                socket.emit('presenter:change_phase', { sessionCode, newPhase });
            }
        },
        [socket, sessionCode]
    );

    const closeInteraction = useCallback(() => {
        if (currentSlidePhase !== 'INTERACTION') return;
        changePhase('RESULTS');
        setTimeLeft(null);
    }, [currentSlidePhase, changePhase]);

    useEffect(() => {
        if (bufferTimeLeft === null) return;
        if (bufferTimeLeft > 0) {
            const timer = setTimeout(() => setBufferTimeLeft(bufferTimeLeft - 1), 1000);

            return () => clearTimeout(timer);
        } else if (bufferTimeLeft === 0) {
            changePhase('INTERACTION');
            if (
                currentSlide &&
                (currentSlide.type === 'quiz-multiple-choice' || currentSlide.type === 'quiz-text-response')
            ) {
                setTimeLeft(currentSlide.timerDuration);
            }
            setBufferTimeLeft(null);
        }
    }, [bufferTimeLeft, changePhase, currentSlide]);

    useEffect(() => {
        if (timeLeft === null) return;
        if (timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);

            return () => clearTimeout(timer);
        } else if (timeLeft === 0) {
            closeInteraction();
        }
    }, [timeLeft, closeInteraction]);

    useEffect(() => {
        try {
            const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (savedData) {
                const parsedSlides = JSON.parse(savedData);
                if (Array.isArray(parsedSlides) && parsedSlides.length > 0) {
                    setSlides(parsedSlides);
                    fetch('/api/auth/get-presenter-token')
                        .then((res) => res.json())
                        .then(({ token }) => {
                            if (!token) throw new Error('Failed to get presenter token');
                            const wsUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'http://localhost:3001';
                            const newSocket = io(wsUrl, { auth: { token } });
                            newSocket.on('connect', () => {
                                setSocket(newSocket);
                                newSocket.emit('presenter:start', parsedSlides);
                            });
                            newSocket.on('session:created', ({ sessionCode }) => {
                                setSessionCode(sessionCode);
                            });
                            newSocket.on('results:update', (results) => {
                                setLiveResults(results);
                            });

                            return () => {
                                newSocket.off('results:update');
                                newSocket.disconnect();
                            };
                        })
                        .catch((error) => console.log('Fetching Error', error));
                } else {
                    router.push('/');
                }
            }
        } catch (error) {
            console.error('Failed to load presentation', error);
            router.push('/');
        }
    }, [router]);

    const navigateTo = useCallback(
        (newIndex: number) => {
            if (newIndex >= 0 && newIndex < slides.length && newIndex !== currentIndex) {
                setCurrentIndex(newIndex);
                setLiveResults({});
                setTimeLeft(null);
                setBufferTimeLeft(null);

                // For the new slide, reset its phase to INSTRUCTIONS and notify participants
                setCurrentSlidePhase('INSTRUCTIONS');
                if (socket && sessionCode) {
                    const newSlide = slides[newIndex];
                    socket.emit('presenter:navigate', { sessionCode, newIndex });
                    // Explicitly reset phase for all participants on navigation
                    socket.emit('presenter:change_phase', { sessionCode, newPhase: 'INSTRUCTIONS' });
                }
            }
        },
        [slides, currentIndex, socket, sessionCode]
    );

    const startInteraction = useCallback(() => {
        if (currentSlidePhase !== 'INSTRUCTIONS' || !currentSlide || isQuiz) return;
        changePhase('INTERACTION');
        if (
            (currentSlide.type === 'multiple-choice' || currentSlide.type === 'text-response') &&
            currentSlide.isTimed &&
            currentSlide.timerDuration
        ) {
            setTimeLeft(currentSlide.timerDuration);
        }
    }, [currentSlidePhase, currentSlide, isQuiz, changePhase]);

    const startQuiz = useCallback(() => {
        if (currentSlidePhase !== 'INSTRUCTIONS' || !isQuiz) return;
        changePhase('GET_READY');
        setBufferTimeLeft(5);
    }, [currentSlidePhase, isQuiz, changePhase]);

    const goToNextSlide = useCallback(() => navigateTo(currentIndex + 1), [currentIndex, navigateTo]);
    const goToPrevSlide = useCallback(() => navigateTo(currentIndex - 1), [currentIndex, navigateTo]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'ArrowRight') goToNextSlide();
            else if (event.key === 'ArrowLeft') goToPrevSlide();
            else if (event.key === 'Enter' && currentSlidePhase === 'INSTRUCTIONS') {
                if (isQuiz) {
                    startQuiz();
                } else {
                    startInteraction();
                }
            } else if (event.key === 'Escape') router.push('/');
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [goToNextSlide, goToPrevSlide, router, currentSlidePhase, startInteraction, startQuiz, isQuiz]);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen();
        else if (document.exitFullscreen) document.exitFullscreen();
    };

    useEffect(() => {
        const onFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
        document.addEventListener('fullscreenchange', onFullscreenChange);

        return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
    }, []);

    if (!currentSlide) {
        return (
            <div className='flex h-screen w-screen items-center justify-center bg-gray-900 text-white'>
                Loading Presentation...
            </div>
        );
    }

    const renderSlide = (slide: Slide) => {
        switch (slide.type) {
            case 'quiz-multiple-choice':
                return (
                    <QuizMultipleChoicePresenter
                        slide={slide}
                        liveResults={liveResults}
                        phase={currentSlidePhase}
                        timeLeft={timeLeft}
                        bufferTimeLeft={bufferTimeLeft}
                        onStart={startQuiz}
                    />
                );
            case 'quiz-text-response':
                return (
                    <QuizTextResponsePresenter
                        slide={slide}
                        liveResults={liveResults}
                        phase={currentSlidePhase}
                        timeLeft={timeLeft}
                        bufferTimeLeft={bufferTimeLeft}
                        onStart={startQuiz}
                    />
                );
            case 'multiple-choice':
                return (
                    <MultipleChoicePresenter
                        slide={slide}
                        liveResults={liveResults}
                        phase={currentSlidePhase}
                        timeLeft={timeLeft}
                        onStart={startInteraction}
                        onStop={closeInteraction}
                    />
                );
            case 'text-response':
                return (
                    <TextResponsePresenter
                        slide={slide}
                        phase={currentSlidePhase}
                        timeLeft={timeLeft}
                        onStart={startInteraction}
                        onStop={closeInteraction}
                        liveResults={liveResults}
                    />
                );
            case 'image':
                return <ImagePresenter slide={slide} />;
            case 'video':
                return <VideoPresenter slide={slide} />;
            case 'text-content':
                return <TextContentPresenter slide={slide} />;
            default:
                return <div>Unsupported slide type</div>;
        }
    };

    return (
        <div className='relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-gray-800'>
            {sessionCode && (
                <div className='absolute top-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-black/50 px-1 py-1 text-center text-white'>
                    <span className='text-sm tracking-widest uppercase'>Join at your-app.com </span>
                    <span className='text-lg font-bold tracking-widest'>{sessionCode}</span>
                </div>
            )}
            <div className='relative h-full w-full'>{renderSlide(currentSlide)}</div>
            <div className='absolute right-4 bottom-4 left-4 z-50 flex items-center justify-between'>
                <div className='flex items-center gap-2 rounded-md bg-black/30 p-2'>
                    <Button
                        variant='ghost'
                        size='icon'
                        onClick={goToPrevSlide}
                        disabled={currentIndex === 0}
                        className='text-white hover:bg-white/20 hover:text-white disabled:text-gray-500'>
                        <ArrowLeft size={20} />
                    </Button>
                    <span className='text-sm font-medium text-white'>
                        {currentIndex + 1} / {slides.length}
                    </span>
                    <Button
                        variant='ghost'
                        size='icon'
                        onClick={goToNextSlide}
                        disabled={currentIndex === slides.length - 1}
                        className='text-white hover:bg-white/20 hover:text-white disabled:text-gray-500'>
                        <ArrowRight size={20} />
                    </Button>
                </div>
                <div className='rounded-md bg-black/30 p-2'>
                    <Button
                        variant='ghost'
                        size='icon'
                        onClick={toggleFullscreen}
                        className='text-white hover:bg-white/20 hover:text-white'>
                        {isFullscreen ? <Shrink size={20} /> : <Expand size={20} />}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default PresentationPage;
