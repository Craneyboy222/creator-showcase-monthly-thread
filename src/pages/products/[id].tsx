import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductDetail } from '../../store/actions/productActions';
import { RootState } from '../../store/reducers';
import { useParams } from 'react-router-dom';
import ProductDetail from '../../components/ProductDetail';
import { Helmet } from 'react-helmet';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const product = useSelector((state: RootState) => state.products.currentItem);
  const loading = useSelector((state: RootState) => state.products.loading);
  const error = useSelector((state: RootState) => state.products.error);

  useEffect(() => {
    dispatch(fetchProductDetail(id));
  }, [dispatch, id]);

  return (
    <div className=\