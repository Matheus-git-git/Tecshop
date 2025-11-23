// ✅ Mapeamento fixo de imagens (suporta .jpg e .jpeg)
const imagens: Record<string, any> = {
  Iphone15: require("../assets/images/Iphone15.jpg"),
  S24: require("../assets/images/S24.jpg"),
  xiaomi14: require("../assets/images/xiaomi14.jpg"),
  motorola50: require("../assets/images/motorola50.jpg"),
  asus: require("../assets/images/asus.jpg"),
  google: require("../assets/images/google.jpg"),
  One: require("../assets/images/One.jpg"),

  // ✅ fallback
  placeholder: require("../assets/images/placeholder.jpg"),
};

// ✅ Lista de produtos
export const produtos = [
  {
    id: "1",
    nome: "iPhone 15 Pro",
    preco: "R$ 8.499,00",
    imagem: imagens.Iphone15 || imagens.placeholder,
  },
  {
    id: "2",
    nome: "Samsung Galaxy S24",
    preco: "R$ 6.999,00",
    imagem: imagens.S24 || imagens.placeholder,
  },
  {
    id: "3",
    nome: "Xiaomi 14 Ultra",
    preco: "R$ 5.499,00",
    imagem: imagens.xiaomi14 || imagens.placeholder,
  },
  {
    id: "4",
    nome: "Motorola Edge 50 Pro",
    preco: "R$ 3.999,00",
    imagem: imagens.motorola50 || imagens.placeholder,
  },
  {
    id: "5",
    nome: "Asus ROG Phone 8",
    preco: "R$ 7.199,00",
    imagem: imagens.asus || imagens.placeholder,
  },
  {
    id: "6",
    nome: "Google Pixel 8",
    preco: "R$ 4.999,00",
    imagem: imagens.google || imagens.placeholder,
  },
  {
    id: "7",
    nome: "OnePlus 12",
    preco: "R$ 5.299,00",
    imagem: imagens.One || imagens.placeholder,
  },
];
