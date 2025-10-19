import formatCurrency from "../helpers/index";
import type { OrderItem } from "../types";
import { useCallback, useMemo } from "react";

type OrderTotalProps = {
    order: OrderItem[]
    tip: number
}

export default function Ordertotal({ order = [], tip}: OrderTotalProps) {
    const subtotal = useCallback(() => {
        return order.reduce((acc, item) => acc + item.price * item.quantity, 0);
    }, [order]);

    const tipAmount = useCallback(() => {
        return subtotal() * tip;
    }, [subtotal, tip]);
    
    const total = useMemo(() => {
        return subtotal() + tipAmount();
    }, [subtotal, tipAmount]);

    return (
        <>
            <div className="space-y-3 ">
                <h3 className="font-black text-2xl">Tips and Order Total</h3>
                <p>
                    Subtotal:
                    <span className="font-bold"> {formatCurrency(subtotal())}</span>
                </p>
                <p>
                    Tip:
                    <span className="font-bold"> {formatCurrency(tipAmount())}</span>
                </p>
                <p>
                    Total:
                    <span className="font-bold"> {formatCurrency(total)}</span>
                </p>

            </div>
            <button className="bg-blue-500 text-white py-2 px-4 rounded mt-4 hover:bg-blue-600">Calc</button>
        </>
    );
}