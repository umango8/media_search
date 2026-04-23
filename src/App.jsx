import React from 'react'

import { fetchPhotos, fetchvideo } from './api/MediaAPI'
import SearchBar from './components/SearchBar'
import Tabs from './components/Tabs'
import Result from './components/Result'

const App = () => {
  return (
    <>
    <SearchBar></SearchBar>
    <Tabs/>
    <Result></Result>
     <div className='flex gap-10'>
       <button onClick={async()=>{
     const data = await fetchPhotos("dog")
     console.log(data.results);
     

    }} >get photos</button>
         {/* <button onClick={async()=>{
     const data = await fetchvideo("dog")
     console.log(data);
     

    }} >get videos</button> */}
     </div>
    </>
  
    
  )
}

export default App