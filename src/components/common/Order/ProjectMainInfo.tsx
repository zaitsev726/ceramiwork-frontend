import { FC } from 'react';
import { Accordion, AccordionTab } from 'primereact/accordion';

import { ProjectDetail } from './ProjectDetail';

import TempImageDetail from 'assets/images/temp-order-detail.png';
import TempImage from 'assets/images/temp-order.png';

import { DraftIcon } from 'assets/icons';

interface IProps {
  number: string;
  name: string;
  date: string;
}

export const ProjectMainInfo: FC<IProps> = ({ number, name, date }) => {
  return (
    <div className='project-main-info order-detail flex align-items-start justify-content-between flex-wrap'>
      <div className='order-detail_info col-8 grid flex flex-wrap'>
        <div className='order-detail_info--preview col-5 flex'>
          <img src={TempImageDetail} />
        </div>
        <div className='order-detail_info--info col-5 flex grid'>
          <div className='col-12'>
            <ProjectDetail number={'Заказ № 1111'} name={'Проект XL'} date={'11.03.2024'} />
          </div>
          <div className='order-detail_info--trim col-12'>
            <div className='order-detail_info--trim_outer'>
              <span>Внешняя отделка: мокрый фасад</span>
            </div>
            <div className='order-detail_info--trim_inner'>
              <span>
                Внутренняя отделка: <DraftIcon /> черновая
              </span>
            </div>
            <div className='order-detail_info--trim_wall'>
              <span>Материалы стен: кирпич</span>
            </div>
            <div className='order-detail_info--trim_base'>
              <span>Фундамент: ленточный </span>
            </div>
            <div className='order-detail_info--trim_layout'>
              <span>Планировка: без второго света </span>
            </div>
          </div>
          <div className='order-detail_info--price col-12'>
            <div>5 500 000 ₽</div>
          </div>
        </div>
        <div className='order-detail_info--status col-1'>
          <div className='order-detail_info--status_btn'>Оплачен</div>
          <div className='order-detail_info--remove_btn'>Удалить</div>
        </div>

        <div className='order-detail_info--additional col-12'>
          <Accordion activeIndex={1}>
            <AccordionTab
              header={
                <div className='order-detail_info--additional_accordion flex justify-content-between flex-wrap'>
                  <div className='order-detail_info--additional_accordion_title'>
                    <span>Дополнительная комплектация </span>
                  </div>
                  <div className='order-detail_info--additional_accordion_img'>
                    <ul>
                      <li>
                        <img src={TempImage} />
                      </li>
                      <li>
                        <img src={TempImage} />
                      </li>
                      <li>
                        <img src={TempImage} />
                      </li>
                    </ul>
                  </div>
                  <div className='order-detail_info--additional_accordion_ctrl'>
                    <span>Раскрыть</span>
                  </div>
                </div>
              }
            >
              <p className='order-detail_info--additional_info m-0'>
                <ul>
                  <li>
                    <img src={TempImage} />
                    <span>Гараж двухместный 5 500 000</span>
                  </li>
                  <li>
                    <img src={TempImage} />
                    <span>Гараж двухместный 5 500 000</span>
                  </li>
                  <li>
                    <img src={TempImage} />
                    <span>Гараж двухместный 5 500 000</span>
                  </li>
                  <li>
                    <img src={TempImage} />
                    <span>Гараж двухместный 5 500 000</span>
                  </li>
                  <li>
                    <img src={TempImage} />
                    <span>Гараж двухместный 5 500 000</span>
                  </li>
                  <li>
                    <img src={TempImage} />
                    <span>Гараж двухместный 5 500 000</span>
                  </li>
                  <li>
                    <img src={TempImage} />
                    <span>Гараж двухместный 5 500 000</span>
                  </li>
                </ul>
              </p>
            </AccordionTab>
          </Accordion>
        </div>
      </div>

      {/* <OrderInputs /> */}
    </div>
  );
};
