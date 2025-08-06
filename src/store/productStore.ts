import create from 'zustand';

interface ProductState {
  products: any[];
  addProduct: (product: any) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
}));