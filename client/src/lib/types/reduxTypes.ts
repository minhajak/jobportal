export type User = {
  id?: string;
  username?: string;
  email: string;
  role?:string
};

export type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
};