import { createContext, useContext, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLocalStorage } from 'hooks/useLocalStorage';
import { LOCATION_KEY, REFRESH_TOKEN_STORAGE_KEY, TOKEN_STORAGE_KEY } from 'common/constants';
import { useAppDispatch, useAppSelector } from 'store';
import { setToken } from 'store/auth/reducer';
import { getUserNew } from 'store/auth/actions';
import { getUserIndividual, getUserOrganization } from 'store/profile/actions';
import { routesPath } from 'routes';
import { Roles } from 'store/auth/types';

const AuthContext = createContext('');

export const AuthProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { token, refreshToken, authUserPreview } = useAppSelector(
    state => state.auth
  );
  const [userToken, setUserToken] = useLocalStorage(TOKEN_STORAGE_KEY, '');
  const [userRefreshToken, setUserRefreshToken] = useLocalStorage(REFRESH_TOKEN_STORAGE_KEY, '');
  const [userLocation, setUserLocation] = useLocalStorage(LOCATION_KEY, '');

  useEffect(() => {
    if (userRefreshToken !== undefined && userToken === undefined) {
      window.localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
      navigate(routesPath.login);
    }
  }, []);


  /*
  * Если неавторизованный человек, заходит по ссылке,
  * например, на главную страницу, то мы кладем в локал сторедж
  * страницу на которую он переходил
  */
  useEffect(() => {
    if (
      userToken === undefined &&
      !location.pathname.includes('login') &&
      !location.pathname.includes('password-restore') &&
      location.pathname !== '/'
    ) {
      const str = location.pathname;
      setUserLocation(str);
      if (location.search !== '') {
        setUserLocation(str.concat(location.search));
      }
    }
  }, [location.pathname]);

  /*
  * смотрим изменения в token/id/userToken
  * если есть информация о корзине, то мы чистим ЛС от этой инфы,
  * делаем запрос на бэк и переводим в корзину
  */
  useEffect(() => {
    const { pathname } = location;
    const prevLocation = window.localStorage.getItem('location');

    if (token && !authUserPreview.userId) {
      const fetchData = async () => {
        await dispatch(getUserNew()).then(response => {
          if (response?.payload?.roles === Roles.CUSTOMER) {
            dispatch(getUserIndividual());
          }
        });
        await dispatch(getUserOrganization());
      };
      fetchData();

      navigate(location);
    }

    /*
     * Если у нас есть инфа в ЛС о предыдщем переходе на сайт,
     * то переводим пользователя туда,
     * иначе переводич на страницу заказов
     */
    if (
      (pathname === routesPath.root ||
        pathname === routesPath.login ||
        pathname === routesPath.registration) &&
        authUserPreview?.id
    ) {
      if (prevLocation !== null && prevLocation !== undefined) {
        navigate(prevLocation);
        window.localStorage.removeItem(LOCATION_KEY);
      } else {
        navigate(routesPath.projects);
      }
    }
  }, [token, userToken, authUserPreview?.id]);

  useEffect(() => {
    const { pathname } = location;
    if (
      pathname === routesPath.emailConfirmation &&
      authUserPreview?.emailConfirmationStatus === 'CONFIRMED'
    ) {
      navigate(routesPath.projects);
    }
  }, [authUserPreview?.emailConfirmationStatus]);

  useEffect(() => {
    setUserToken(token);
  }, [token]);

  useEffect(() => {
    setUserRefreshToken(refreshToken);
  }, [refreshToken]);

  useEffect(() => {
    const { pathname } = location;

    if (userToken) {
      dispatch(setToken({ token: userToken }));
    }
  }, [userToken]);

  const value = useMemo(
    () => ({
      userToken
    }),
    [setUserToken]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
