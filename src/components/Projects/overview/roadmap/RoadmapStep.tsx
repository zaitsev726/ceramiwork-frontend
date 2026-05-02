import React, { useState } from 'react';
import { IProjectStepResponse } from "../../../../store/projects/steps/types";
import { FileImage } from "../../../FileImage/FileImage";
import { Modal } from '../../../common/Modals';
import {StepTitle, Step, Date, Image, ModalImage, Text, Content} from './styles';
import { FileByIdContent } from '../../../common/File/FileByIdContent';
export const RoadmapStep: React.FC<IProjectStepResponse> = ({
                                                        completionDate,
                                                        title,
                                                        imageId,
                                                        completed
                                                    }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <Step completed={completed}>
            <Content>
                <Text>
                    <Date>{completionDate}</Date>
                    <StepTitle>{title}</StepTitle>
                </Text>
                <Image onClick={openModal}>
                  {imageId && <FileByIdContent fileId={imageId} />}
                </Image>
            </Content>

            {isModalOpen && (
                <Modal
                    visible={isModalOpen}
                    onClose={closeModal}
                    title={title}
                >
                    <ModalImage>
                        <FileByIdContent fileId={imageId} />
                    </ModalImage>
                </Modal>
            )}
        </Step>
    );
};