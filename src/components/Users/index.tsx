import React, { FC, useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Dropdown } from 'primereact/dropdown';

import { useAppSelector, useAppDispatch } from 'store';
import { getAllUsers } from 'store/users/actions';
import { LoadMoreButton } from 'components/common/LoadMoreButton';
import { regions } from 'store/ui/actions';
import staticData from 'common/static.json';

import { routesPath } from 'routes';

const users = staticData.users.list;
const regionsList = staticData.regions.list;
const roleName = {
  ADMIN: 'Админ',
  CUSTOMER: 'Заказчик'
};

const pageSize = 5;

export const UsersPage: FC = () => {
  const dispatch = useAppDispatch();
  const { list } = useAppSelector(state => state.users);
  const { regionMap } = useAppSelector(state => state.ui);

  const [filters, setFilters] = useState({ role: null, region: null });

  useEffect(() => {
    dispatch(getAllUsers({pageNum: 0, pageSize}))
    dispatch(regions());
  }, []);

  const setParams = (params: any, roleFilter: string | null) => {
    if (roleFilter) {
      if (roleFilter === 'CUSTOMER') {
        params.role = roleFilter;
      }
    }
    if (filters.region) {
      params.region = filters.region;
    }
  }

  useEffect(() => {
    const params = {
      pageNum: 0,
      pageSize
    };
    setParams(params, filters.role)
    if (filters.role !== null || filters.region !== null) {
      dispatch(getAllUsers(params));
    }
  }, [filters.role, filters.region]);

  const loadMore = params => {
    const { pageNum, pageSize } = params
    const newParams = {
      pageNum: pageNum,
      pageSize: pageSize,
    }
    setParams(newParams, filters.role)
    dispatch(getAllUsers(newParams));
  };

  return (
    <div className='users'>
      <div className='users-list'>
        <div className='users-list--header flex justify-content-between flex-wrap'>
          <div className='users-list--header-title'>
            <span>{users.title}</span>
          </div>
          <div className='users-list--header-request'>
            <span>
              <NavLink to={routesPath.partners}>
                <button>{users.requestButton}</button>
              </NavLink>
            </span>
          </div>
        </div>

        <div className='users-list--filters'>
          {users?.filters?.map((filter, key) => {
            return (
              <div key={key} className='users-list--filters-filter'>
                <Dropdown
                  value={filters.role}
                  onChange={e => setFilters({ ...filters, role: e.value })}
                  options={filter.roleFilters}
                  optionLabel='name'
                  placeholder='Роль'
                  className='w-full md:w-14rem'
                  showClear
                />
              </div>
            );
          })}
          {regionsList.filters.map((filter, key) => {
            return (
              <div key={key} className='users-list--filters-filter'>
                <Dropdown
                  value={filters.region}
                  onChange={e => setFilters({...filters, region: e.value})}
                  options={filter.regionFilters}
                  optionLabel='name'
                  placeholder='Область'
                  className='w-full md:w-14rem'
                  showClear
                />
              </div>
            );
          })}
        </div>
        {list?.data?.map((user, key) => {
          return (
            <div key={key} className='users-list--item'>
              <div className='users-list--item_card'>
                {/* Пока что убрали, т.к. нужных id нет на бэке */}
                {/*<div className='users-list--item_card-id'>*/}
                {/*  <span> {key + 1}</span>*/}
                {/*</div>*/}
                <div className='users-list--item_card-name'>
                  <span>{user?.name ? user?.name : ''} {(user?.organizationName && user?.name) && '•'} {user?.organizationName ? user?.organizationName : ''}</span>
                  {(!user?.organizationName && !user?.name) && <span>Не указано</span>}
                </div>
                <div>
                  <span>Почта: {user?.email}</span>
                </div>
                <div>
                  <span>Роль: {!!user?.partnerType ? PartnerTypes[user?.partnerType] : roleName[user?.role]}</span>
                </div>
                <div>
                  <span>
                    {' '}
                    Область:&nbsp;
                    {user?.individualRegion && regionMap[user?.individualRegion]}
                    {user?.individualRegion && user?.organizationRegions && ' • '}
                    {user?.organizationRegions.length > 0 && user?.organizationRegions?.map((region, key) => {
                      return (
                        <span key={key}>
                          {regionMap[region]}{key + 1 !== user?.organizationRegions.length ? ',' : ''}&nbsp;
                        </span>
                      );
                    })}
                  </span>
                </div>
                <div className='users-list--item_card-additional flex align-items-end justify-content-between flex-wrap'>
                  <div></div>
                  <div>
                    <NavLink to={`/user/${user.id}`}>
                      <button>Перейти</button>
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <LoadMoreButton
        loadAction={loadMore}
        start={1}
        step={pageSize}
        size={list.size}
        filterState={filters}
      />
    </div>
  );
};
