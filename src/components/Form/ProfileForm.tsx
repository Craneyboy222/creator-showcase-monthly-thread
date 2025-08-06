import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { updateProfile } from '../../api/user';
import { Spinner } from '../UI/Spinner';
import { Alert } from '../UI/Alert';

const profileSchema = z.object({
  username: z.string().min(2, 'Username must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
});

export const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
  });

  const mutation = useMutation(updateProfile, {
    onSuccess: () => console.log('Profile updated'),
    onError: (error: any) => console.error(error),
  });

  const onSubmit = (data: any) => mutation.mutate(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\