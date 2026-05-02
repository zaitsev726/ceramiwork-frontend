import React from 'react';
import { NavLink } from 'react-router-dom';
import staticData from 'common/static.json';

import { InstagramIcon, LogoIcon, PinterestIcon, TGIcon, VKIcon, YoutubeIcon } from 'assets/icons';
import { routesPath } from '../../../routes';

enum SocialNetworks {
  VK = 'vk',
  TELEGRAM = 'telegram',
  YOUTUBE = 'youtube',
  PINTEREST = 'pinterest',
  INSTAGRAM = 'instagram'
}

const infoList = {
  title: 'Информация',
  data: [
    {
      label: 'Юридические документы',
      link: routesPath.info.documents
    },
    // {
    //   label: 'Контакты',
    //   link: routesPath.info.contacts
    // },
    {
      label: 'О нас',
      link: routesPath.info.about
    },
    {
      label: 'ЭДО',
      link: routesPath.info.edms
    }
  ]
};

export const MainFooter: React.FC = () => {
  const getSocialIcon = (socialName: string) => {
    switch (socialName) {
      case SocialNetworks.VK:
        return <VKIcon className='footer-socials__icon' />;
      case SocialNetworks.TELEGRAM:
        return <TGIcon className='footer-socials__icon' />;
      case SocialNetworks.YOUTUBE:
        return <YoutubeIcon className='footer-socials__icon' />;
      case SocialNetworks.PINTEREST:
        return <PinterestIcon className='footer-socials__icon' />;
      case SocialNetworks.INSTAGRAM:
        return <InstagramIcon className='footer-socials__icon' />;
      default:
        return;
    }
  };

  const logoBlock = () => {
    return (
      <div>
        <NavLink to={routesPath.info.about}>
          <LogoIcon className='logo' />
        </NavLink>
      </div>
    );
  };

  return (
    <div className='footer'>
      <div className='footer__wrapper'>
        <div className='footer__left'>
          <NavLink className={'footer__logo footer-logo'} to={routesPath.info.about}>
            <LogoIcon className='footer-logo__icon' />
          </NavLink>

          <p className='footer__tos'>
            Использование сайта означает согласие с&nbsp;
            <a href={routesPath.info.documents} className='footer__link'>
              Пользовательским соглашением
            </a>
            &nbsp;и&nbsp;
            <a href={routesPath.info.documents} className='footer__link'>
              Политикой обработки персональных данных
            </a>
            {/* <div dangerouslySetInnerHTML={{__html: staticData.footer.disclaimers.tos}}></div> */}
          </p>

          {/*<div className='footer__socials footer-socials'>*/}
          {/*  {staticData.footer.socialLinks.map((social, key) => {*/}
          {/*    return (*/}
          {/*      <div*/}
          {/*        key={key}*/}
          {/*        className={*/}
          {/*          social?.name === 'instagram'*/}
          {/*            ? 'footer-socials__item footer-socials__item--remark'*/}
          {/*            : 'footer-socials__item'*/}
          {/*        }>*/}
          {/*        {getSocialIcon(social.name)}*/}
          {/*      </div>*/}
          {/*    );*/}
          {/*  })}*/}
          {/*</div>*/}
          {/*<p className='footer__desc'>{staticData.footer.disclaimers.instagram}</p>*/}
        </div>

        <div className='footer__right footer-right'>
          <div className='footer-right__wrapper'>
            <ul className='footer-right__list footer-right-list'>
              <li className='footer-right-list__title'>{infoList.title}</li>
              {infoList.data.map((link, key) => {
                return (
                  <li key={key} className='footer-right-list__item'>
                    <a href={link.link} className='footer-right-list__link'>
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/*<ul className='footer-right__list footer-right-list'>*/}
            {/*  <li className='footer-right-list__title'>{staticData.footer.calcList.title}</li>*/}
            {/*  {staticData.footer.calcList.data.map((link, key) => {*/}
            {/*    return (*/}
            {/*      <li key={key} className='footer-right-list__item'>*/}
            {/*        <a href={link.link} className='footer-right-list__link'>*/}
            {/*          {link.label}*/}
            {/*        </a>*/}
            {/*      </li>*/}
            {/*    );*/}
            {/*  })}*/}
            {/*</ul>*/}

            <div className='footer-right__info footer-right-info'>
              <p className='footer-right-info__text'>{staticData.footer.addressList.name}</p>

              <p className='footer-right-info__text'>
                {staticData.footer.addressList.inn.label}
                <span className='footer-right-info__text footer-right-info__text--light'>
                  {' '}
                  {staticData.footer.addressList.inn.value},{' '}
                </span>
                {staticData.footer.addressList.ogrn.label}
                <span className='footer-right-info__text footer-right-info__text--light'>
                  {' '}
                  {staticData.footer.addressList.ogrn.value}
                </span>
              </p>
              <p className='footer-right-info__text footer-right-info__text--light'>
                {staticData.footer.addressList.address}
              </p>
              {/*<a*/}
              {/*  href='mailto:support@ceramiwork.moscow'*/}
              {/*  target='_blank'*/}
              {/*  className='footer-right-info__email'*/}
              {/*  rel='noreferrer'>*/}
              {/*  {staticData.footer.addressList.email}*/}
              {/*</a>*/}
              {/*<NavLink to={'https://ceramiwork.moscow/voprosi'} className='footer-right-info__help'>*/}
              {/*  {staticData.footer.help}*/}
              {/*</NavLink>*/}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
