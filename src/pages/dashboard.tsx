import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserThreads } from '../store/actions/threadActions';
import { RootState } from '../store/reducers';
import ThreadList from '../components/ThreadList';
import { Helmet } from 'react-helmet';

const DashboardPage: React.FC = () => {
  const dispatch = useDispatch();
  const userThreads = useSelector((state: RootState) => state.threads.userItems);
  const loading = useSelector((state: RootState) => state.threads.loading);
  const error = useSelector((state: RootState) => state.threads.error);

  useEffect(() => {
    dispatch(fetchUserThreads());
  }, [dispatch]);

  return (
    <div className=\