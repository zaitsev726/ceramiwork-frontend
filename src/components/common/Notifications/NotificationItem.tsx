import { FC, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CrossIcon } from 'assets/icons';
import { useAppDispatch } from 'store';
import { uiSlice } from 'store/ui/reducer';

import { routesPath } from 'routes';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alerts';

interface Props {
  id: number;
  header: string;
  message: string;
  errorType?: string;
}

const NotificationItem: FC<Props> = ({ id, header, message, errorType = '' }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { removeNotification } = uiSlice.actions;

  useEffect(() => {
    setTimeout(() => {
      dispatch(removeNotification(id));
    }, 15000);
  }, []);

  const handleClose = () => {
    dispatch(removeNotification(id));
  };

  const isShowButton = () => {
    if (errorType === 'email') {
      return true;
    }

    return false;
  }

  const emailConfirmationAction = () => {
    dispatch(removeNotification(id));
    navigate(routesPath.emailConfirmation);
  }
  
  return (
    <Alert>
      <AlertTitle>{header}</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
      { isShowButton() &&
        <a role='button' className='notifications-link' onClick={ emailConfirmationAction }>
          Перейти
        </a>
      }
      <CrossIcon className='cursor-pointer' onClick={handleClose} />
    </Alert>
  );
};

export default NotificationItem;
