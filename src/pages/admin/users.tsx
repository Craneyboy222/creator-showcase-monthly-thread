import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../../store/adminSlice';
import UserList from '../../components/UserList';
import { RootState } from '../../store';

const AdminUsersPage: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.admin.users);
  const loading = useSelector((state: RootState) => state.admin.loading);
  const error = useSelector((state: RootState) => state.admin.error);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div className=\