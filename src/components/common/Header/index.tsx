import React, { FC, useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

import staticData from 'common/static.json';

import { useAppSelector } from 'store';

import { routesPath } from 'routes';

import { LogoIcon, MapPickerIcon, MessageIcon, ProfileIcon } from 'assets/icons';

export const MainHeader: FC = () => {
  const { authUserPreview } = useAppSelector(state => state.auth);

  const [currentRoleHeader, setCurrentRoleHeader] = useState('guest');

  const isGuest = () => {
    return authUserPreview?.roles === 'GUEST';
  };

  useEffect(() => {
    const role = authUserPreview?.roles.toLowerCase();
    setCurrentRoleHeader(role);
  }, [authUserPreview?.roles]);

  return (
    <div className='header'>
      <div className='header__wrapper'>
        <div className='header__top header-top'>
          <div className='header-top__list header-top-list'>
            <a
              href={routesPath.info.about}
              target='_blank'
              className='header-top-list__link'
              rel='noreferrer'>
              {staticData.header.common.aboutLink}
            </a>

            <a href='#' className='header-top-list__link header-top-list__link--city'>
              <MapPickerIcon className='header-top-list__icon' />
              {staticData.header.common.city}
            </a>
          </div>
          {!isGuest() && (
            <div className='header-top__bar header-top-bar'>
              <div className='header-top-bar__links header-top-bar-links'>
                <MessageIcon
                  onClick={() => {
                    window.location.replace('https://t.me/kapital_support');
                  }}
                  className='header-top-bar-links__item header-top-bar-links__item--message'
                />

                <NavLink className='header-top-bar-links__link' to={routesPath.profile}>
                  <ProfileIcon className='header-top-bar-links__item header-top-bar-links__item--profile' />
                </NavLink>
              </div>
            </div>
          )}
        </div>

        <div className='header__bottom header-bottom'>
          <div className={'header-bottom__logo header-bottom-logo'}>
            <LogoIcon className='header-bottom-logo__icon' />
          </div>

          <div className='header-bottom__menu header-bottom-menu'>
            {staticData.header[currentRoleHeader]?.routes.map((link, key) => {
              return (
                <NavLink key={key} className={'header-bottom-menu-item__link'} to={link.route}>
                  {link.label}
                </NavLink>
              );
            })}

            <div className='header-bottom-menu__buttons header-bottom-menu-buttons'>
              <NavLink
                to={staticData.header[currentRoleHeader]?.button.route}
                className='header-bottom-menu-buttons__item'>
                {staticData.header[currentRoleHeader]?.button.label}
              </NavLink>
            </div>
          </div>

          <div className='header-bottom-menu header-bottom-menu--mobile'>
            {/* TODO прописать условия отображения иконки + тоггла и кнопки входа*/}

            {/* <NotificationIcon className='header-top-bar-links__item header-top-bar-links__item--notification' /> */}

            <NavLink
              to={staticData.header[currentRoleHeader]?.button.route}
              className='header-bottom-menu-buttons__item'>
              {staticData.header[currentRoleHeader]?.button.label}
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};
