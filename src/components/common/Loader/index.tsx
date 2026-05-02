import { FC } from 'react';
import styled, { keyframes } from 'styled-components';
import { flexCenter } from 'styles/mixins';

interface LoaderProps {
    size?: 'small' | 'medium' | 'large';
    text?: string;
}

export const Loader: FC<LoaderProps> = ({ size = 'medium', text }) => {
    return (
        <LoaderContainer>
            <SpinnerWrapper size={size}>
                <SpinnerCircle delay="0s" size={size} />
                <SpinnerCircle delay="0.2s" size={size} />
                <SpinnerCircle delay="0.4s" size={size} />
            </SpinnerWrapper>
            {text && <LoaderText>{text}</LoaderText>}
        </LoaderContainer>
    );
};

const pulseAnimation = keyframes`
    0%, 100% {
        transform: scale(0.5);
        opacity: 0.5;
    }
    50% {
        transform: scale(1);
        opacity: 1;
    }
`;

const LoaderContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${({ theme }) => theme.spacing.md};
`;

const SpinnerWrapper = styled.div<{ size: string }>`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing.xs};
    ${flexCenter}
`;

const SpinnerCircle = styled.div<{ delay: string; size?: string }>`
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.primary_green};
    animation: ${pulseAnimation} 1.5s infinite ease-in-out;
    animation-delay: ${props => props.delay};

    ${({ size }) => {
        switch (size) {
            case 'small':
                return `width: 8px; height: 8px;`;
            case 'large':
                return `width: 16px; height: 16px;`;
            default:
                return `width: 12px; height: 12px;`;
        }
    }}
`;

const LoaderText = styled.p`
    margin-top: ${({ theme }) => theme.spacing.sm};
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.sm};
`;