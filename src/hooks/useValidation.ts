import { useState } from 'react';

interface ValidationRules {
  [key: string]: (value: string) => string;
}

const useValidation = (rules: ValidationRules) => {
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (field: string, value: string) => {
    const error = rules[field] ? rules[field](value) : '';
    setErrors({ ...errors, [field]: error });
    return error;
  };

  return { errors, validate };
};

export default useValidation;