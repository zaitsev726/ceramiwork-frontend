import React, { FC, useEffect, useState } from 'react';

import { restorePassword } from 'store/auth/actions';
import {useAppDispatch} from 'store';

import { FormDescription } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';


export const FollowRestoreLinkPending: FC<{
  email: string
}> = ({email}) => {
  const dispatch = useAppDispatch();
  const [counter, setCounter] = useState(59);

  const [cooldown, setCooldown] = useState(true);

  const startCountdown = () => {
    let timerValue = 59;
    const intervalId = setInterval(() => {
      if (timerValue > 1) {
        timerValue -= 1;
        setCounter(timerValue);
      } else {
        clearInterval(intervalId);
        setCooldown(false);
      }
    }, 1000);
  };

  useEffect(() => {
    startCountdown()
  }, []);

  const secondsFormat = () => {
    if (counter > 9) {
      return `00:${counter}`;
    }

    return `00:0${counter}`;
  };


  const requestNewEmail = () => {
    if (cooldown) {
      return
    }

    dispatch(
      restorePassword({
        email: email
      })
    );
    setCounter(59);
    startCountdown();
    setCooldown(true);
  };

  return (
    <div className="bg-background h-fit items-center flex flex-col justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle>Проверьте ваш почтовый ящик</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Мы отправили инструкции по смене пароля на ваш почтовый ящик
            </CardDescription>
            <div className="flex flex-col gap-6">
              {cooldown && (
                <span>
                  Отправка следующего письма возобновится через {secondsFormat()}
                </span>
              )}
              {!cooldown && (
                <Button variant='link' onClick={requestNewEmail}>
                  Отправить письмо повторно
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
