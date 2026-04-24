import React from 'react'
import { useDispatch } from 'react-redux';
import { setActiveTab } from '../redux/features/searchSlice';

const Tabs = () => {
  const dispatch = useDispatch()
      const tabs = ["Photos", "Videos"];
  return (
    <div className="flex gap-2 p-4">
      {tabs.map((tab, index) => (
        <button
          key={index}
          className="px-4 py-2 text-sm rounded-full bg-gray-100 hover:bg-gray-200"
          onClick={()=>{
            dispatch(setActiveTab(tab))
          }}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

export default Tabs