import { useState } from "react";
import type { Menu, OrderItem } from "../types";

export default function useOrder() {
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [tip, setTip] = useState<number>(0);
  const addItem = (item: Menu) => {
    // Sólo permitir agregar/incrementar si el item está disponible
    if (!item.available) {
      // opcional: informar para debug
      alert("This item is not available.");
      return;
    }

    const itemExists = order.find((orderItem) => orderItem.id === item.id); // Check if item exists in order

    if (itemExists) {
      const updatedOrder = order.map((orderItem) => {
        if (orderItem.id === item.id) {
          return { ...orderItem, quantity: orderItem.quantity + 1 };
        }
        return orderItem;
      });
      setOrder(updatedOrder);
    } else {
      const newOrderItem: OrderItem = { ...item, quantity: 1 };
      setOrder([...order, newOrderItem]);
    }
  };

  const removeItem = (itemId: Menu["id"]) => {
    const updatedOrder = order.filter((orderItem) => orderItem.id !== itemId);
    setOrder(updatedOrder);
  };

  const saveOrder: () => void = () => {
    console.log("Order saved:", order);
  }
const clearOrder: () => void = () => {
    setOrder([]);
    setTip(0);
  }
  return { order, addItem, removeItem, tip, setTip, saveOrder, clearOrder };
}
