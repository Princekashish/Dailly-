export type Category = {
  _id: string;
  name: string;
};
export type Product = {
  _id?: string;
  title: string;
  description?: string;
  price: number;
  mrp?: number;
  stock: number;
  images: string[];
  isActive: boolean;
  categoryId: Category;
};

export type ProductForm = {
  title: string;
  description?: string;
  price: number;
  mrp?: number;
  stock: number;
  images: (File | string)[]; // preview can be URL, upload is File
  isActive: boolean;
  categoryId: Category;
};

// export type ProductSubmit = {
//   title: string;
//   description?: string;
//   price: number;
//   mrp?: number;
//   stock: number;
//   images: file[];
//   isActive: boolean;
//   categoryId: string; // send only ID
// };
