
import { useEffect } from 'react'
import { fetchPhotos , fetchvideo } from '../api/MediaAPI'
import { setQuery, setLoading , setError , setresult } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'

const Result = () => {
    const {query , activeTab , result , loading , error } = useSelector((store)=>store.search)
    const getData = async ()=>{
        let data
        if (activeTab == "photos"){
         data = await fetchPhotos(query)
            console.log(data);
        }
        if (activeTab == "videos"){
         data = await fetchvideo(query)
            console.log(data);
        }
    }

  return (
    
      <button onClick={getData}>get data</button>
  )
}

export default Result