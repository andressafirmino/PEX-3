export type ApplicationError = {
  name: string;
  message: string;
};

export type RequestError = {
  status: number;
  data: object | null;
  statusText: string;
  name: string;
  message: string;
};

export type Products = {
  name: string;
  price: number;
  description: string;
  type: string;
  imageUrl?: string;
};

export type Admin = {
  user: string;
  password: string;
}