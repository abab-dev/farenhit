export interface TextLineData {
    content: string;
    bold?: boolean;
    italics?: boolean;
    underline?: boolean;
    color?: string;
    textAlign?: 'left' | 'center' | 'right';
}

interface BaseSlide {
    id: string;
    type: string;
    title: string;
    speakerNotes?: string;
    backgroundColor?: string;
    textColor?: string;
    showInstructionsBar?: boolean;
    showQrCode?: boolean;
    mainImageUrl?: string;
    imageLayout?: string;
    isTimed?: boolean;
    timerDuration?: number;
    backgroundImageUrl?: string;
}

export type MultipleChoiceVisualizationType = 'bars' | 'donut' | 'pie';

export interface MultipleChoiceSlideType extends BaseSlide {
    type: 'multiple-choice';
    question: TextLineData;
    additionalDetails?: TextLineData;
    options: { id: string; text: string; color?: string }[];
    allowMultipleSelections: boolean;
    correctAnswerIds?: string[];
    visualizationType: MultipleChoiceVisualizationType;
    showResponsesAsPercentage?: boolean;
    responses?: { [optionId: string]: number };
}

export interface QuizMultipleChoiceSlideType extends BaseSlide {
    type: 'quiz-multiple-choice';
    question: TextLineData;
    options: { id: string; text: string; color?: string }[];
    correctAnswerIds: string[];
    timerDuration: number;
    responses?: { [optionId: string]: number };
}

export interface TextResponseSlideType extends BaseSlide {
    type: 'text-response';
    question: TextLineData;
    placeholder?: string;
}

export interface QuizTextResponseSlideType extends BaseSlide {
    type: 'quiz-text-response';
    question: TextLineData;
    placeholder?: string;
    correctAnswers: string[];
    timerDuration: number;
}

export interface ImageContentSlideType extends BaseSlide {
    type: 'image';
    heading?: TextLineData;
}

export interface VideoContentSlideType extends BaseSlide {
    type: 'video';
    heading?: TextLineData;
    videoUrl: string;
}

export interface TextContentSlideType extends BaseSlide {
    type: 'text-content';
    content: any;
}

export type Slide =
    | MultipleChoiceSlideType
    | TextResponseSlideType
    | ImageContentSlideType
    | VideoContentSlideType
    | TextContentSlideType
    | QuizMultipleChoiceSlideType
    | QuizTextResponseSlideType;

export type NewSlideType =
    | 'multiple-choice'
    | 'text-response'
    | 'image'
    | 'video'
    | 'text-content'
    | 'quiz-multiple-choice'
    | 'quiz-text-response';

export const DEFAULT_OPTION_COLORS = ['#663399', '#22C55E', '#EF4444', '#3B82F6', '#F59E0B', '#EC4899'];
