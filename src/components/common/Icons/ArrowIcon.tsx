import React, { FC } from 'react';

interface ArrowIconProps {
    className?: string;
    color?: string;
    size?: number;
    direction?: 'left' | 'right';
}

export const ArrowIcon: FC<ArrowIconProps> = ({
                                                  className = '',
                                                  color = 'currentColor',
                                                  size = 24,
                                                  direction = 'left'
                                              }) => {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            className={className}
            style={direction === 'right' ? { transform: 'rotate(180deg)' } : undefined}
        >
            <path
                d="M19 12H5M5 12L12 19M5 12L12 5"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};