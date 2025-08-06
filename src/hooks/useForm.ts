import { useState } from 'react';

interface FormFields {
  [key: string]: any;
}

const useForm = (initialValues: FormFields) => {
  const [values, setValues] = useState<FormFields>(initialValues);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  };

  const resetForm = () => setValues(initialValues);

  return { values, handleChange, resetForm };
};

export default useForm;