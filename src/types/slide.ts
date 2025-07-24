import { JSONContent } from '@tiptap/react';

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
    backgroundImageUrl?: string;
    showInstructionsBar?: boolean;
    showQrCode?: boolean;
    mainImageUrl?: string;
    imageLayout?: string;
}

export type MultipleChoiceVisualizationType = 'bars' | 'donut' | 'pie';

export interface MultipleChoiceSlideType extends BaseSlide {
    type: 'multiple-choice';
    question: TextLineData;
    additionalDetails?: TextLineData;
    options: { id: string; text: string; color?: string }[];
    correctAnswerIds: string[];
    selectMultipleOptions?: boolean;
    visualizationType: MultipleChoiceVisualizationType;
    showResponsesAsPercentage?: boolean;
    responses?: { [optionId: string]: number };
    isTimed?: boolean;
    timerDuration?: number;
}

export interface TextResponseSlideType extends BaseSlide {
    type: 'text-response';
    question: TextLineData;
    placeholder?: string;
    isTimed?: boolean;
    timerDuration?: number;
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
    content: JSONContent;
}

export type Slide =
    | MultipleChoiceSlideType
    | TextResponseSlideType
    | ImageContentSlideType
    | VideoContentSlideType
    | TextContentSlideType;

export type NewSlideType = 'multiple-choice' | 'text-response' | 'image' | 'video' | 'text-content'; // And here

export const DEFAULT_OPTION_COLORS = ['#663399', '#22C55E', '#EF4444', '#3B82F6', '#F59E0B', '#EC4899'];
