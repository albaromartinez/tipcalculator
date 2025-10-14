import { useState } from "react";
import type { Menu, OrderItem } from "../types";

export default function useOrder() {
  const [order, setOrder] = useState<OrderItem[]>([]);

  const addItem = (item: Menu) => {
    const itemExists = order.find(orderItem => orderItem.id === item.id); // Check if item exists in order

    if(itemExists){
        const updatedOrder = order.map(orderItem => {
          if(orderItem.id === item.id){
            return {...orderItem, quantity: orderItem.quantity + 1};
          }
          return orderItem;
        });
        setOrder(updatedOrder);
    }else{
        const newOrderItem: OrderItem = { ...item, quantity: 1 };
        setOrder([...order, newOrderItem]);
        console.log(order);
    }
  };
  return { addItem };
}
