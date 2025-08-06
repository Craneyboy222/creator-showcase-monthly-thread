import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../store/actions/authActions';
import { RootState } from '../store/reducers';
import useForm from '../hooks/useForm';
import { Helmet } from 'react-helmet';
import { useHistory } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const { values, handleChange, handleSubmit } = useForm({
    email: '',
    password: ''
  });
  const dispatch = useDispatch();
  const history = useHistory();
  const authError = useSelector((state: RootState) => state.auth.error);

  const onSubmit = () => {
    dispatch(login(values.email, values.password)).then(() => {
      history.push('/dashboard');
    }).catch(err => console.error(err));
  };

  return (
    <div className=\