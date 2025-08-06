import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchCategoryDetail } from '../../store/categorySlice';
import { RootState } from '../../store';

const CategoryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const category = useSelector((state: RootState) => state.categories.currentCategory);
  const loading = useSelector((state: RootState) => state.categories.loading);
  const error = useSelector((state: RootState) => state.categories.error);

  useEffect(() => {
    if (id) {
      dispatch(fetchCategoryDetail(id));
    }
  }, [dispatch, id]);

  return (
    <div className=\