export interface Gift {
  name: string;
  note?: string;
  tag?: string;
  links?: string[];
}

export interface Category {
  name: string;
  gifts: Gift[];
}

export interface GiftFile {
  title?: string;
  owner?: string;
  year?: number;
  categories?: Category[];
  gifts?: Gift[];
}
