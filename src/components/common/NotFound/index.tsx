import { FC } from 'react';

import { NavLink } from 'react-router-dom';

import { NotFoundIcon } from 'assets/icons';

import { ROUTES } from 'common/constants';

import staticData from 'common/static.json';
const pageStaticText = {
  ...staticData.notFound
};
 
export const NotFoundPage: FC = () => {
  return (
    <div className='not-found'>

      <div className='not-found__wrapper'>
        <h1 className='not-found__title'>{pageStaticText.title}</h1>
        <NotFoundIcon className='not-found__img'/>
        <p className='not-found__text'>
          Извините, такой страницы у нас нет. <br></br>
          Мы поможем найти нужную информацию.
        </p>
        <NavLink to={ROUTES.PROJECTS} className='not-found__link'>
          {pageStaticText.buttonText}
        </NavLink>
      </div>

    </div>
  );
};
