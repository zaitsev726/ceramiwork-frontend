import React, { FC, useState, useRef, useEffect } from 'react';
import { FileImage } from '../../FileImage/FileImage';
import { Modal } from '../../common/Modals';
import {
    GalleryContainer,
    MainImageContainer,
    ArrowButton,
    ThumbnailsContainer,
    ThumbnailsWrapper,
    ThumbnailsScroll,
    Thumbnail,
    ThumbnailArrow,
    ModalContent,
    ModalImage,
    ModalNavButton,
    ImageCounter
} from './styles';
import { ArrowIcon } from "../Icons/ArrowIcon";
import { FileByIdContent } from '../File/FileByIdContent';

interface ImageGalleryProps {
    images: string[];
    // mainImageId: string | undefined;
    className?: string;
}

export const ImageGallery: FC<ImageGalleryProps> = ({ images, className = '' }) => {
    // Определяем начальный индекс - если есть mainImageId, находим его в массиве images
    // const initialIndex = 0;

    // Используем найденный индекс (или 0, если не найдено) для инициализации состояния
    const [activeIndex, setActiveIndex] = useState(0);
    const thumbnailsRef = useRef<HTMLDivElement>(null);

    // Состояние для модального окна
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalImageIndex, setModalImageIndex] = useState(0);

    // Обновляем активный индекс при изменении mainImageId
    // useEffect(() => {
    //     if (mainImageId) {
    //         const index = images.findIndex(imageId => imageId === mainImageId);
    //         if (index >= 0) {
    //             setActiveIndex(index);
    //         }
    //     }
    // }, [images]);

    // Переход к предыдущему изображению
    const handlePrevImage = () => {
        setActiveIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
    };

    // Переход к следующему изображению
    const handleNextImage = () => {
        setActiveIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
    };

    // Выбор конкретного изображения
    const handleSelectImage = (index: number) => {
        setActiveIndex(index);
    };

    // Прокрутка миниатюр влево
    const handleScrollLeft = () => {
        if (!thumbnailsRef.current) return;

        const scrollAmount = 200;
        thumbnailsRef.current.scrollLeft -= scrollAmount;
    };

    // Прокрутка миниатюр вправо
    const handleScrollRight = () => {
        if (!thumbnailsRef.current) return;

        const scrollAmount = 200;
        thumbnailsRef.current.scrollLeft += scrollAmount;
    };

    // Функции для модального окна
    const openModal = () => {
        setModalImageIndex(activeIndex);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const handleModalPrevImage = () => {
        setModalImageIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleModalNextImage = () => {
        setModalImageIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
    };

    // При изменении активного изображения, прокручиваем к нему в ленте миниатюр
    useEffect(() => {
        if (!thumbnailsRef.current) return;

        const thumbnail = thumbnailsRef.current.children[activeIndex] as HTMLElement;
        if (!thumbnail) return;

        const thumbnailsContainer = thumbnailsRef.current;
        const containerWidth = thumbnailsContainer.clientWidth;

        // Позиция миниатюры относительно контейнера
        const thumbnailPosition = thumbnail.offsetLeft;
        const thumbnailWidth = thumbnail.offsetWidth;

        // Центрирование миниатюры в видимой области
        const scrollTo = thumbnailPosition - (containerWidth / 2) + (thumbnailWidth / 2);

        // Плавно прокручиваем к нужной позиции
        thumbnailsContainer.scrollTo({
            left: scrollTo,
            behavior: 'smooth'
        });
    }, [activeIndex]);

    // Обработка клавиш при открытом модальном окне
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isModalOpen) return;

            if (e.key === 'ArrowLeft') {
                handleModalPrevImage();
            } else if (e.key === 'ArrowRight') {
                handleModalNextImage();
            } else if (e.key === 'Escape') {
                closeModal();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isModalOpen]);

    if (!images.length) {
        return null;
    }

    return (
        <>
            <GalleryContainer className={className}>
                <MainImageContainer onClick={openModal}>
                    <FileByIdContent fileId={images[activeIndex]} />
                    {images.length > 1 && (
                        <>
                            <ArrowButton direction="left" onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}>
                                <ArrowIcon/>
                            </ArrowButton>
                            <ArrowButton direction="right" onClick={(e) => { e.stopPropagation(); handleNextImage(); }}>
                                <ArrowIcon direction="right"/>
                            </ArrowButton>
                        </>
                    )}
                </MainImageContainer>

                {images.length > 1 && (

                    <ThumbnailsContainer>
                        <ThumbnailArrow direction="left" onClick={handleScrollLeft}>
                            <ArrowIcon/>
                        </ThumbnailArrow>
                        <ThumbnailsWrapper>
                            <ThumbnailsScroll ref={thumbnailsRef}>
                                {images.map((image, index) => (
                                    <Thumbnail
                                        key={image}
                                        active={index === activeIndex}
                                        onClick={() => handleSelectImage(index)}
                                    >
                                        <FileByIdContent fileId={image} />
                                    </Thumbnail>
                                ))}
                            </ThumbnailsScroll>
                        </ThumbnailsWrapper>
                        <ThumbnailArrow direction="right" onClick={handleScrollRight}>
                            <ArrowIcon direction="right"/>
                        </ThumbnailArrow>
                    </ThumbnailsContainer>
                )}
            </GalleryContainer>

            {/* Модальное окно для просмотра изображений */}
            <Modal
                visible={isModalOpen}
                onClose={closeModal}
                fullscreen={true}
                hideHeader={true}
                width={'90vw'}
            >
                <ModalContent>
                    <ModalImage>
                        <FileImage
                            fileId={images[modalImageIndex]}
                            alt={`Полноэкранное изображение ${modalImageIndex + 1}`}
                        />
                    </ModalImage>

                    {images.length > 1 && (
                        <>
                            <ArrowButton direction="left" onClick={handleModalPrevImage}>
                                <ArrowIcon/>
                            </ArrowButton>
                            <ArrowButton direction="right" onClick={handleModalNextImage}>
                                <ArrowIcon direction="right"/>
                            </ArrowButton>
                            <ImageCounter>{modalImageIndex + 1} / {images.length}</ImageCounter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </>
    );
};