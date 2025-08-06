import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchThreads } from '../store/actions/threadActions';
import { RootState } from '../store/reducers';
import ThreadList from '../components/ThreadList';
import { Helmet } from 'react-helmet';

const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const threads = useSelector((state: RootState) => state.threads.items);
  const loading = useSelector((state: RootState) => state.threads.loading);
  const error = useSelector((state: RootState) => state.threads.error);

  useEffect(() => {
    dispatch(fetchThreads());
  }, [dispatch]);

  return (
    <div className=\