import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrderDetail } from '../../store/actions/orderActions';
import { RootState } from '../../store/reducers';
import { useParams } from 'react-router-dom';
import OrderDetail from '../../components/OrderDetail';
import { Helmet } from 'react-helmet';

const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const order = useSelector((state: RootState) => state.orders.currentItem);
  const loading = useSelector((state: RootState) => state.orders.loading);
  const error = useSelector((state: RootState) => state.orders.error);

  useEffect(() => {
    dispatch(fetchOrderDetail(id));
  }, [dispatch, id]);

  return (
    <div className=\