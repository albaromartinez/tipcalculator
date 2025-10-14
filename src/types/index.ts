export type Menu= {
  id: number;
  name: string;
  price: number;
  available: boolean;
}

export type OrderItem = Menu & {
  quantity: number;
}