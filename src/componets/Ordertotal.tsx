import formatCurrency from "../helpers/index";
import type { OrderItem } from "../types";
import { useCallback, useMemo } from "react";

type OrderTotalProps = {
    order: OrderItem[]
    tip: number
    saveOrder: () => void;
    clearOrder: () => void;
}

export default function Ordertotal({ order = [], tip, saveOrder, clearOrder }: OrderTotalProps) {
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
            <div className="space-y-3 mt-2">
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
                    <span className="font-bold text-2xl"> {formatCurrency(total)}</span>
                </p>

            </div>
            <button
                className="w-full mt-10 p-2 text-white uppercase font-black bg-blue-500 hover:bg-blue-600 disabled:opacity-0"
                onClick={() => saveOrder()}
                disabled={order.length === 0}
            >Save Order</button>
            <button
                className="w-full mt-4 p-2 text-white uppercase font-black bg-red-500 hover:bg-red-600 disabled:opacity-0"
                onClick={() => clearOrder()}
                disabled={order.length === 0}
            >Clear</button>
        </>
    );
}