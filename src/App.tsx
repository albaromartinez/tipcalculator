import { menu } from './data/menu_data'
import MenuItem from './componets/MenuItem'
import useOrder from './hoks/useOrder'
import Consumption from './componets/Consumption'
import Ordertotal from './componets/Ordertotal';
import TipPercentageForm from './componets/TipPercentageForm';

function App() {
  const { order, addItem, removeItem, tip, setTip, saveOrder, clearOrder } = useOrder();

  return (
    <>
      <header className="bg-amber-400 py-4 ">
        <h1 className="text-4xl text-center font-bold ">
          Tip Calculator
        </h1>
      </header>

      <main className='max-w-7lx mx-auto grid md:grid-cols-2 bg-amber-300'>
        <div className=' bg-red-500 p-10 '>
          <h2 className=' text-3xl text-center font-black mb-10'>Menu</h2>
          {menu.map(item => (
            <MenuItem
              key={item.id}
              item={item}
              addItem={addItem}
            />
          ))}
        </div>
        <div className=' bg-green-500 p-10 '>
        {
          order.length > 0 ? (
            <>

                <Consumption
                  order={order}
                  removeItem={removeItem}
                />
                <TipPercentageForm
                  tip={tip}
                  setTip={setTip}
                />
                <Ordertotal
                  order={order}
                  tip={tip}
                  saveOrder={saveOrder}
                  clearOrder={clearOrder}
                />
            </>
          ) : <p className='text-center h-auto'>No items in the order</p>
        }
        </div>
      </main>
    </>
  )
}

export default App
