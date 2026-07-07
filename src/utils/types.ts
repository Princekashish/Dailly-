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

export type LaundryCategory = {
  _id: string;
  description: string;
  isActive: boolean;
  name: string;
  image?: string;
};

export type LaundryItems = {
  _id: string;
  name: string;
  description: string;
  image?: string;
  isActive: boolean;
  price: {
    dryClean: number;
    iron: number;
    normal: number;
    washIron: number;
  };
  category: LaundryCategory;
};
