import type { OrderItem } from "../types";
import formatCurrency from "../helpers/index";

type consumptionProps = {
    order: OrderItem[]
    removeItem: (itemId: OrderItem["id"]) => void
}

export default function Consumption({ order, removeItem }: consumptionProps) {


    return (
        <div className="max-w-md mx-auto flex flex-col items-center gap-4 ">
            <h2 className='text-3xl text-center font-black pb-6'>Consumo</h2>
            {
                order.length === 0 ? (
                    <p className="text-center ">No items ordered</p>
                ) : (
                    order.map(item => (
                        <div key={item.id} className="w-full border-b pb-2 flex justify-between items-center">
                            <div className="">
                                <h3 className="font-semibold">{item.name}</h3>
                                {item.quantity > 1 ? <p>Quantity: {item.quantity}</p> : null}

                                <p>Price: {formatCurrency(item.price * item.quantity)}</p>
                            </div>
                            <button className="h-auto w-auto bg-red-600 text-white rounded px-3  font-black" onClick={() => removeItem(item.id)}>x</button>
                        </div>
                    ))
                )
            }
            {/* <p className="bg-yellow-300">Total: {formatCurrency(order.reduce((acc, item) => acc + item.price * item.quantity, 0))}</p> */}

        </div >
    );
}
