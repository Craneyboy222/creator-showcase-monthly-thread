export interface QueryResult {
  command: string;
  rowCount: number;
  oid: number;
  rows: any[];
  fields: any[];
  _parsers: any[];
  RowCtor: any;
  rowAsArray: boolean;
}

export interface QueryConfig {
  name?: string;
  text: string;
  values?: any[];
}