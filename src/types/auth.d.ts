type TMetaObject = {
  current_page: number;
  from: number;
  last_page: number;
  links: { active: boolean; label: string; url: string | null }[];
  path: string;
  per_page: number;
  to: number;
  total: number;
};

type TLinksObject = {
  first: string | null;
  last: string | null;
  next: string | null;
  prev: string | null;
};

type TLoginUserData = {
  id: number;
  uuid: string;
  full_name: string;
  email: string;
  role: string;
  phone_number: string;
  created_at: string;
  image: string | null;
  status: string;
  last_login: string;
};

type TLoginResponse = {
  user: TLoginUserData;
  status: boolean;
  token: string;
};

type TUsersResponse = {
  data: TLoginUserData[];
  links: TLinksObject;
  meta: TMetaObject;
};

export type {
  TLoginUserData,
  TLoginResponse,
  TUsersResponse,
  TMetaObject,
  TLinksObject,
};
