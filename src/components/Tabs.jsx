import React from 'react'

const Tabs = () => {
      const tabs = ["Photos", "Videos"];
  return (
    <div className="flex gap-2 p-4">
      {tabs.map((tab, index) => (
        <button
          key={index}
          className="px-4 py-2 text-sm rounded-full bg-gray-100 hover:bg-gray-200"
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

export default Tabs