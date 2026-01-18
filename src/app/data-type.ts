export interface SignUp{
  id?: string
  name?: string,
  email?: string,
  password?: string
}

export interface Login{
  id?: string
  email?: string,
  password?: string
}

export interface Product{
  id?: string
  name?: string,
  price?: number,
  category?: string,
  color?: string,
  image?: string,
  description?: string
}

export interface ProductCarouselItem{
  description: string;
  id?: string,
  name?: string,
  image?: string
}
