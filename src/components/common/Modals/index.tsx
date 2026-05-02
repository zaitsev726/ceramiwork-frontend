import React from 'react';
import styled from 'styled-components';
import { Dialog } from 'primereact/dialog';

interface ModalProps {
    visible: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    className?: string;
    width?: string;
}

const ModalTitle = styled.h2`
    margin: 0;
    font-size: ${({ theme }) => theme.typography.fontSize.lg};
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
    color: ${({ theme }) => theme.colors.text.primary};
`;

const ModalContent = styled.div`
    padding: ${({ theme }) => theme.spacing.xs};
`;

const HeaderContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: ${({ theme }) => theme.spacing.md};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const CloseButton = styled.button`
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: ${({ theme }) => theme.colors.grey_dark};
    transition: color ${({ theme }) => theme.transition.base};

    &:hover {
        color: ${({ theme }) => theme.colors.black};
    }
`;

export const Modal: React.FC<ModalProps> = ({
                                                visible,
                                                onClose,
                                                title,
                                                children,
                                                className,
                                                width = '70vw'
                                            }) => {
    return (
        <Dialog
            visible={visible}
            onHide={onClose}
            dismissableMask
            closeOnEscape
            showHeader={false}
            draggable={false}
            resizable={false}
            className={className}
            style={{ width: width }}
        >
            <HeaderContainer>
                <ModalTitle>{title}</ModalTitle>
                <CloseButton onClick={onClose}>&times;</CloseButton>
            </HeaderContainer>
            <ModalContent>
                {children}
            </ModalContent>
        </Dialog>
    );
};