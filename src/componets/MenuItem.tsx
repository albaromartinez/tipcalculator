import type { Menu } from '../types/index'

type menuItemProps = {
  item: Menu
  addItem: (item: Menu) => void
}

export default function MenuItem({ item, addItem }: menuItemProps) {
  return (
      <button className='bg-white  border-3 border-sky-400  w-full p-4 m-2 rounded-2xl shadow-md hover:shadow-xl hover:bg-gray-100 transition-all grid grid-cols-2 gap-4' onClick={() => addItem(item)}>
        <p>{item.name}</p>
        <p className='font-bold col'>${item.price}</p>
        <p className={`${item.available ? 'text-green-800 font-black' : 'text-orange-600 font-black'}`}>{item.available ? 'Available' : 'Sold Out'}</p>
      </button>
  )
}

