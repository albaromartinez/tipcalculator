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
      <header className="bg-sky-400 py-6 ">
        <h1 className="text-4xl text-center font-bold ">
          Tip Calculator
        </h1>
      </header>

      <main className='max-w-7lx mx-auto grid md:grid-cols-2 bg-gray-100'>
        <div className=' p-10 '>
          <h2 className=' text-3xl text-center font-black mb-10'>Menu</h2>
          {menu.map(item => (
            <MenuItem
              key={item.id}
              item={item}
              addItem={addItem}
            />
          ))}
        </div>
        <div className='  p-10 '>
          {
            order.length > 0 ? (
              <>
                <Consumption
                  order={order}
                  removeItem={removeItem}
                />
                <div className="max-w-md mx-auto flex flex-col gap-4 ">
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
                </div>
              </>
            ) : <p className='text-center h-auto'>No items in the order</p>
          }
        </div>
      </main>
      <footer>
      <p className="text-center p-4 bg-gray-200">© 2024 Tip Calculator. All rights reserved AJMC.</p>
      </footer>
    </>
  )
}

export default App
