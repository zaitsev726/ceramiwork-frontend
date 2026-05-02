import { FC, useState, useEffect } from 'react';

import staticData from 'common/static.json';

const staticText = staticData.buttons.loadMore;

export const LoadMoreButton: FC<{
  loadAction?: Function;
  start?: number;
  step?: number;
  size?: number;
  partnerType?: string;
  filterState?: any;
}> = ({ loadAction, start, step, size, partnerType, filterState }) => {
  const [currentPosition, setPosition] = useState(start);
  const [isShow, showButton] = useState(!!size);
  const [prevFilterState, setPrevFilterState] = useState<any | undefined>(filterState);

  useEffect(() => {
    if (filterState && prevFilterState && filterState !== prevFilterState) {
      setPrevFilterState(filterState);
      setPosition(start);
    }
  }, [filterState]);

  const loadMore = () => {
    if (!partnerType) {
      loadAction({
        pageNum: currentPosition,
        pageSize: step,
      });
    } else {
      loadAction({
        pageNum: currentPosition,
        pageSize: step,
        partnerType: partnerType?.toUpperCase()
      });
    }

    if ((currentPosition + 1) * step !== size) {
      setPosition(currentPosition + 1);
    }

    if ((currentPosition + 1) * step === size) {
      showButton(false);
    }
  };

  useEffect(() => {
    showButton(!!(currentPosition * step < size));
  }, [size]);

  useEffect(() => {
    showButton(!!(currentPosition * step < size));
  }, [currentPosition]);

  return (
    <>
      {isShow && (
        <button className='button__more' onClick={() => loadMore()}>
          {staticText.label}
        </button>
      )}
    </>
  );
};
