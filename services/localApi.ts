import { produtos } from "../data/products";

export const fetchProdutos = (): Promise<typeof produtos> =>
  new Promise((resolve) => setTimeout(() => resolve(produtos), 600));
