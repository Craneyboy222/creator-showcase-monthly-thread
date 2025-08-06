/* Object utilities */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export function mergeDeep(target: any, source: any): any {
  if (typeof target !== 'object' || typeof source !== 'object') {
    throw new Error('Both target and source must be objects');
  }
  for (const key in source) {
    if (source[key] instanceof Object) {
      if (!target[key]) {
        target[key] = {};
      }
      mergeDeep(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

export function isEmptyObject(obj: object): boolean {
  return Object.keys(obj).length === 0;
}