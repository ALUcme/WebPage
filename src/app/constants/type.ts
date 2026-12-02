export interface DocBullet {
  data: string;
}

export interface DocTable {
  head: string[];
  line: string[][];
}

export interface DocInfo {
  path: string;
  doc: DocBullet[];
  table: DocTable;
  cod: string[];
  wave?: string;
  exp: string;
}

export interface DocItem {
  title: string;
  name: string;
  info: DocInfo;
}