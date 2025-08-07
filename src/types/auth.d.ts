type TLoginUserData = {
  id: number;
  uuid: string;
  full_name: string;
  email: string;
  role: string;
  phone_number: string;
  created_at: string;
  image: string | null;
};

type TLoginResponse = {
  user: TLoginUserData;
  status: boolean;
  token: string;
};

export type {
  TLoginUserData,
  TLoginResponse,
};
