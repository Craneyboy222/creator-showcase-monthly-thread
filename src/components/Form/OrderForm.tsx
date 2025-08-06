import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { createOrder } from '../../api/orders';
import { Spinner } from '../UI/Spinner';
import { Alert } from '../UI/Alert';

const orderSchema = z.object({
  productName: z.string().min(2, 'Product name must be at least 2 characters'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
});

export const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(orderSchema),
  });

  const mutation = useMutation(createOrder, {
    onSuccess: () => console.log('Order created'),
    onError: (error: any) => console.error(error),
  });

  const onSubmit = (data: any) => mutation.mutate(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\