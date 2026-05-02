import { FC } from 'react';
import { BackIcon } from 'assets/icons';
import { useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { RiArrowLeftLine, RiSendToBack, RiSkipBackFill } from 'react-icons/ri';

export const BackButton: FC<{
  wrapperClass?: string;
  backAction?: () => void;
}> = ({ wrapperClass, backAction }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (backAction) {
      backAction();
    } else {
      navigate(-1);
    }
  };

  return (
    <Button variant='outline' size='lg' className='border-ring font-normal text-xl p-5 hover:cursor-pointer group m-2' onClick={handleClick}>
      <div className='flex items-center gap-2'>
        <RiArrowLeftLine className='size-7 transition-transform duration-200 ease-in-out group-hover:-translate-x-1.5' />
        <span className='transition-transform duration-200 ease-in-out group-hover:-translate-x-1'>Назад</span>
      </div>
    </Button>
  );
};
