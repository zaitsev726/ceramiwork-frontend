import { OrganizationPreview } from "store/users/types";
import { useAppSelector } from "store";
import { AuthorityGroundMap, OrganizationMap, OrganizationType } from "store/profile/types";
import { useState } from "react";

export const OrganizationData = ({userData}: { userData: OrganizationPreview }) => {
    const { regionMap } = useAppSelector(state => state.ui);
    const [isShowAllRegions, setIsShowAllRegions] = useState<boolean>(false)

    return (
      <>
        <div className="user-card-data__areas user-card-data-areas">
          <span className="user-card-data-areas__text">Область: </span>
          <div className="user-card-data-areas__list">
            {userData?.regions && userData?.regions.length <= 2
              && userData?.regions.map(region => {
                return (
                  <div className="user-card-data-areas__item">{regionMap[region]}</div>
                )
              })
            }
            {!isShowAllRegions && userData?.regions && userData?.regions.length > 2
              && userData?.regions.slice(0,2).map(region => {
                return (
                  <div className="user-card-data-areas__item">{regionMap[region]}</div>
                )
              })
            }
            {isShowAllRegions && userData?.regions && userData?.regions.length > 2
              && userData?.regions.map(region => {
                return (
                  <div className="user-card-data-areas__item">{regionMap[region]}</div>
                )
              })
            }

            {userData?.regions?.length > 2 && !isShowAllRegions && (
              <div
                className="user-card-data-areas__item user-card-data-areas__item--more"
                onClick={()=>{
                    setIsShowAllRegions(true);
                }}
              >Развернуть</div>
            )}
          </div>
        </div>

        <hr className='user-card-data__line'/>

        <div className="user-card-data__items user-card-data-items">
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">Наименование организации</div>
            <div className="user-card-data-items-item__info">{userData?.organization?.name}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">Форма организации</div>
            <div className="user-card-data-items-item__info">{OrganizationMap[userData?.organization?.payload?.organizationType]}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">ИНН</div>
            <div className="user-card-data-items-item__info">{userData?.organization?.inn}</div>
          </div>
          {userData?.organization?.payload?.organizationType === OrganizationType.JURIDICAL_PERSON ? (
            <>
              <div className="user-card-data-items__item user-card-data-items-item">
                <div className="user-card-data-items-item__name">КПП</div>
                <div className="user-card-data-items-item__info">{userData?.organization?.payload?.kpp}</div>
              </div>
              <div className="user-card-data-items__item user-card-data-items-item">
                <div className="user-card-data-items-item__name">ОГРН</div>
                <div className="user-card-data-items-item__info">{userData?.organization?.payload?.ogrn}</div>
              </div>
            </>
          ) : (
            <div className="user-card-data-items__item user-card-data-items-item">
              <div className="user-card-data-items-item__name">ОГРНИП</div>
              <div className="user-card-data-items-item__info">{userData?.organization?.payload?.ogrnip}</div>
            </div>
          )}
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">ФИО ответственного лица</div>
            <div className="user-card-data-items-item__info">{userData?.organization?.responsiblePerson.name}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">Основание полномочий</div>
            <div className="user-card-data-items-item__info">{AuthorityGroundMap[userData?.organization?.responsiblePerson.authorityGround]}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">Юридический адрес</div>
            <div className="user-card-data-items-item__info">{userData?.organization?.legalAddress}</div>
          </div>
        </div>
      </>
    );
};