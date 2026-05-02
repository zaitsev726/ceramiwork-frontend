import { FC } from 'react';

import { useAppSelector } from 'store';
import SpinnerGif from 'assets/images/spinner.gif';

export const Spinner: FC = () => {
  const { isSpinnerShow } = useAppSelector(state => state.ui);

  return (
    <>
      {isSpinnerShow && (
        <div className='spinner'>
          <div className='spinner-opacity-wrap'></div>
          <div className='spinner-gif'>
            <img src={SpinnerGif}></img>
          </div>
        </div>
      )}
    </>
  );
};
