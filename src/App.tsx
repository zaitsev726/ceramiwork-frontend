import React from 'react';
import { Provider } from 'react-redux';
import { ApplicationState } from 'store';
import { Store } from 'redux';
import { History } from 'history';
import moment from 'moment';
import 'moment/locale/ru';
import { v4 as uuidv4 } from 'uuid';
import { ThemeProvider } from './styles/ThemeProvider';
import { GlobalStyles } from './styles/GlobalStyles';
import { Toaster } from '@/components/ui/sonner';
import { addLocale } from 'primereact/api';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
// import 'primeflex/primeflex.css';
import 'assets/index.scss';
import './styles/globals.css';

import { RouterProvider } from 'react-router-dom';
import { router } from 'routes/routes';

window.uuidv4 = uuidv4;

interface MainProps {
  store: Store<ApplicationState>;
  history: History;
}

const App: React.FC<MainProps> = ({ store }) => {
  moment.locale('ru');
  addLocale('ru', {
    firstDayOfWeek: 0,
    dayNames: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'],
    dayNamesShort: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'],
    dayNamesMin: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'],
    monthNames: [
      'Январь',
      'Февраль',
      'Март',
      'Апрель',
      'Май',
      'Июнь',
      'Июль',
      'Август',
      'Сентябрь',
      'Октябрь',
      'Ноябрь',
      'Декабрь'
    ],
    monthNamesShort: [
      'Январь',
      'Февраль',
      'Март',
      'Апрель',
      'Май',
      'Июнь',
      'Июль',
      'Август',
      'Сентябрь',
      'Октябрь',
      'Ноябрь',
      'Декабрь'
    ],
    today: '',
    clear: 'Очистить'
  });

  return (
    <ThemeProvider>
      <GlobalStyles />
      <Provider store={store}>
        <RouterProvider router={router} />
        <Toaster
          position='top-right'
          expand={false}
          closeButton
          duration={4000}
          visibleToasts={5}
          gap={12}
          offset={16}
        />
      </Provider>
    </ThemeProvider>
  );
};

export default App;
