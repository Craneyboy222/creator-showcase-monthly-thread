import Ajv, { JSONSchemaType } from 'ajv';

const ajv = new Ajv();

export function validateData<T>(schema: JSONSchemaType<T>, data: T): boolean {
  const validate = ajv.compile(schema);
  const valid = validate(data);
  if (!valid) {
    console.error(validate.errors);
  }
  return valid || false;
}
