import { menu } from './data/menu_data'
import MenuItem from './componets/MenuItem'
import useOrder from './hoks/useOrder'

function App() {
  const { addItem } = useOrder();

  return (
    <>
      <header className="bg-amber-400 py-4 ">
        <h1 className="text-4xl text-center font-bold ">
          Tip Calculator
        </h1>
      </header>

      <main className='max-w-7lx mx-auto my-10 grid md:grid-cols-2'>
        <div className=''>
          <h2 className=' text-3xl text-center font-black mb-10'>Menu</h2>
          {menu.map(item => (
            <MenuItem
              key={item.id}
              item={item}
              addItem={addItem}
            />
          ))}
        </div>

        <div className=''>
          <h2 className='text-3xl text-center font-black'>Consumo</h2>
        </div>
      </main>
    </>
  )
}

export default App
