import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../store/actions/authActions';
import { RootState } from '../store/reducers';
import useForm from '../hooks/useForm';
import { Helmet } from 'react-helmet';
import { useHistory } from 'react-router-dom';

const RegisterPage: React.FC = () => {
  const { values, handleChange, handleSubmit } = useForm({
    username: '',
    email: '',
    password: ''
  });
  const dispatch = useDispatch();
  const history = useHistory();
  const authError = useSelector((state: RootState) => state.auth.error);

  const onSubmit = () => {
    dispatch(register(values.username, values.email, values.password)).then(() => {
      history.push('/login');
    }).catch(err => console.error(err));
  };

  return (
    <div className=\