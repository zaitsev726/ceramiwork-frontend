import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Dialog } from 'primereact/dialog';
import { validations } from 'helpers/validations';
import { useAppSelector } from 'store';

import { Input } from 'components/common/Input/input';

import { CrossNew } from 'assets/icons';
import { array } from 'yup';

export const Categories: FC<{
  title?: string;
  modalTitle?: string;
  emptyText?: string;
  emptyButton?: string;
  categories: any;
  selectedCategories: any;
  isShowAddButton?: boolean;
  isShowRemoveButton?: boolean;
  selectedAction: any;
  saveAction?: any;
  removeAction?: any;
}> = ({
  title = '',
  modalTitle = '',
  emptyText = '',
  emptyButton = '',
  categories = [],
  selectedCategories = {},
  isShowAddButton = true,
  isShowRemoveButton = true,
  selectedAction,
  saveAction,
  removeAction
}) => {
  const [newCategoryMode, setNewCategoryMode] = useState(false);
  const { authUserPreview } = useAppSelector(state => state.auth);

  const isAdmin = () => {
    return authUserPreview.roles === 'ADMIN';
  };

  const methods = useForm({
    mode: 'onChange',
    defaultValues: {
      name: ''
    }
  });

  const onSubmit = formData => {
    setNewCategoryMode(false);
    saveAction(formData.name);
    methods.reset();
  };

  const {
    formState: { isValid }
  } = methods;

  const isActiveCategory = (id: string) => {
    if (selectedCategories.length) {
      return selectedCategories.includes(id);
    } else {
      return id === selectedCategories?.id;
    }
  };

  const isEmptyList = () => {
    return !categories.length;
  };

  return (
    <div className='typical-nodes__category typical-nodes-category'>
      <h1 className='typical-nodes-category__title'>{title}</h1>
      {isEmptyList() ? (
        <div className='typical-nodes-category__info typical-nodes-info'>
          <p className='typical-nodes-info__title typical-nodes-info__title--empty'>{emptyText}</p>
          <div
            className='typical-nodes-info__button'
            onClick={() => {
              setNewCategoryMode(true);
            }}>
            {emptyButton}
          </div>
        </div>
      ) : (
        <>
          <div className='typical-nodes-category__list typical-nodes-list'>
            {categories?.map(catergory => {
              return (
                <div
                  key={uuidv4()}
                  className={`typical-nodes-list__item typical-nodes-list-item ${isActiveCategory(catergory?.id) && 'typical-nodes-list__item--active'} `}
                  onClick={() => {
                    selectedAction(catergory?.id);
                  }}>
                  {catergory?.name}
                  {isAdmin() && isShowRemoveButton && (
                    <CrossNew
                      className='typical-nodes-list-item__close'
                      onClick={async e => {
                        e.stopPropagation();
                        removeAction(catergory?.id);
                      }}
                    />
                  )}
                </div>
              );
            })}
            {isShowAddButton && (
              <div
                className='typical-nodes-list__item typical-nodes-list__item--added typical-nodes-list-item'
                onClick={() => {
                  setNewCategoryMode(true);
                }}>
                <CrossNew className='typical-nodes-list-item__add' />
              </div>
            )}
          </div>
        </>
      )}
      <Dialog
        visible={newCategoryMode}
        onHide={() => {
          methods.reset();
          setNewCategoryMode(false);
        }}
        header={modalTitle}
        className='typical-nodes__modal typical-nodes-modal'>
        <FormProvider {...methods}>
          <form
            className='typical-nodes-modal__form typical-nodes-modal-form'
            onSubmit={methods.handleSubmit(onSubmit)}>
            <Input
              name='name'
              validations={validations.category}
              classNameInput='input-item'
              classNameValid='input-wrapper--valid'
              classNameError='input-wrapper--error'
              classNameLabel='input-wrapper'
              placeholder='Фундамент'
              label='Наименование категории'
            />
            <div className='typical-nodes-modal__buttons typical-nodes-modal-buttons'>
              <div
                className='typical-nodes-modal-buttons__item'
                onClick={() => {
                  methods.reset();
                  setNewCategoryMode(false);
                }}>
                Отменить
              </div>
              <button
                className={`typical-nodes-modal-buttons__item typical-nodes-modal-buttons__item--active ${!isValid && 'disabled'}`}>
                Сохранить
              </button>
            </div>
          </form>
        </FormProvider>
      </Dialog>
    </div>
  );
};
