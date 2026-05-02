import React, {FC} from 'react';
import {IProjectResponse} from "../../../../store/projects/root/types";
import { ImageGallery } from 'components/common/ImageGallery';
import {QueryHandler} from "../../../common/DataQuery";
import {useGetProjectDetailsQuery} from "../../../../store/projects/root/api";
import {useGetProjectImagesQuery} from "../../../../store/projects/images/api";
import {IProjectImagePreview} from "../../../../store/projects/images/types";
import {HeroSection, Text, ProjectImage, Content, Container} from './styles'

export const ProjectHero: FC<{ projectId: string }> = ({ projectId }) => {
  return (projectId &&
    <HeroSection>
      <Container>
        <Content>
            <ProjectImages projectId={projectId} />
            <ProjectInfo projectId={projectId} />
        </Content>
      </Container>
    </HeroSection>
  );
};

export const ProjectInfo: FC<{ projectId: string }> = ({ projectId }) => {
  const query = useGetProjectDetailsQuery(projectId);

  return (
      <QueryHandler
          {...query}
          onRetry={query.refetch}
          errorComponent={<div>Не удалось загрузить данные проекта</div>}
      >
        {(project) => (
            <ProjectInfoContent
                project={project}
            />
        )}
      </QueryHandler>
  )
}

export const ProjectInfoContent: FC<{ project: IProjectResponse }> = ({ project }) => {
  return (
      <Text>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </Text>
  )
}

export const ProjectImages: FC<{ projectId: string }> = ({ projectId }) => {
  const query = useGetProjectImagesQuery({projectId: projectId});

  return (
      <QueryHandler
          {...query}
          onRetry={query.refetch}
          errorComponent={<div>Не удалось загрузить данные проекта</div>}
      >
        {(projectImages) => (
            <ProjectImagesContent
                projectImages={projectImages.data}
            />
        )}
      </QueryHandler>
  )
}

export const ProjectImagesContent: FC<{ projectImages: IProjectImagePreview[] }> = ({ projectImages }) => {
    const fileIds = projectImages.map(image => image.fileId);
    // const mainFileId = projectImages.find(image => image.main)?.fileId;

    return fileIds.length > 0 && (
     <ProjectImage>
       <ImageGallery
           // mainImageId={mainFileId}
           images={fileIds}
       />
     </ProjectImage>
 )
}