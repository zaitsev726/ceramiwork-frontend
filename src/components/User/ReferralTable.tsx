import { ReferralUsageResponse } from "services/api/referralApi";
import { routesPath } from "routes";
import { Roles } from "store/auth/types";
import { useNavigate } from "react-router-dom";
import { PartnerType } from "services/api/partnersApi";
import moment from "moment/moment";

export const ReferralTable = ({role, partnerType, userReferral}: {role?: Roles, partnerType?: PartnerType, userReferral: ReferralUsageResponse}) => {
    const navigate = useNavigate();

    const openOrder = (id: string) => {
        navigate(`${routesPath.orderDetail.replace(':id', id)}`);
    };

    return (
      <div className="user-card__orders user-card-orders">
        <div className="user-card-orders__wrapper">
          <table className="user-card-orders__table user-card-orders-table">
            <thead className='user-card-orders-table__head'>
              <tr className="user-card-orders-table__header user-card-orders-table">
                <th className='user-card-orders-table__item'>
                  ID заказа
                </th>
                <th className='user-card-orders-table__item'>
                  Дата заказа
                </th>
                  <th className='user-card-orders-table__item'>
                     Стоимость заказа
                  </th>
                  <th className='user-card-orders-table__item'>
                      Вознаграждение
                  </th>
                  <th className='user-card-orders-table__item'>
                  </th>
              </tr>
            </thead>
            <tbody className='user-card-orders-table__body'>
              {userReferral?.referralInfoWithOrderData && userReferral?.referralInfoWithOrderData.map(row => {
                return (
                  <tr className='user-card-orders-table-row'>
                    <td className='user-card-orders-table-row__item'>
                      {row?.number}
                    </td>
                    <td className='user-card-orders-table-row__item'>
                        {row?.timeCreated ? moment(row?.timeCreated).format('DD/MM/YYYY').replaceAll('/', '.') : ''}
                    </td>
                    <td className='user-card-orders-table-row__item'>
                      { row?.amount
                        ? row?.amount.toFixed().replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g, '$1 ')
                        : '0'}{''} ₽
                    </td>
                    <td className='user-card-orders-table-row__item'>
                      { row?.income
                        ? row?.income.toFixed().replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g, '$1 ')
                        : '0'}{''} ₽
                    </td>
                    <td className='user-card-orders-table-row__item'>
                      <div
                        className="user-card-orders-table-row__button"
                        onClick={() => {
                          openOrder(row?.id);
                        }}
                      >
                        Перейти
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="user-card-orders__total user-card-orders-total">
          <div className="user-card-orders-total__item">
            <div className="user-card-orders-total__text">Заказы</div>
            <div className="user-card-orders-total__data">{userReferral?.totalOrdersCount}</div>
          </div>

          <div className="user-card-orders-total__item">
            <div className="user-card-orders-total__text">Общая сумма</div>
            <div className="user-card-orders-total__data">{ userReferral?.totalOrdersAmount
                ? userReferral?.totalOrdersAmount.toFixed().replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g, '$1 ')
                : '0'}{''} ₽</div>
          </div>

          <div className="user-card-orders-total__item">
            <div className="user-card-orders-total__text">Сумма вознаграждения</div>
            <div className="user-card-orders-total__data">{ userReferral?.totalIncome
                ? userReferral?.totalIncome.toFixed().replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g, '$1 ')
                : '0'}{''} ₽</div>
          </div>
        </div>
      </div>
    )
}