import { useEffect } from 'react'
import { fetchPhotos, fetchvideo } from '../api/MediaAPI'
import { setLoading, setError, setresult } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'

const Result = () => {
  const dispatch = useDispatch()

  const { query, activeTab , result , error , loading} = useSelector((store) => store.search)

  useEffect(() => {
    const getData = async () => {
      try {
        dispatch(setLoading())

        let data

        if (activeTab === "Photos") {
          let  response = await fetchPhotos(query)
          
            data = response.results.map((item)=>({
                id:item.id,
                type:'photo',
                title:item.alt_description,
                thumbnail:item.urls.small,
                src:item.urls.full
    

          }  ))
              console.log(response.results);
            
        }

        if (activeTab === "Videos") {
          let response = await fetchvideo(query)
          data = response.map((item)=>({
             id:item.id,
                type:'video',
                title:item.user.name || 'video',
                thumbnail:item.image,
                src:item.video_files[0].link
          }))
            console.log(data);
        }
      
        
        dispatch(setresult(data))
        dispatch(setError(null))
      } catch (err) {
        dispatch(setError(err.message))
      } 
    }

    if (query) {
      getData()
    }
   
  }, [query, activeTab, dispatch])
if (!query) {
    return <h1 className='w-full flex justify-center'>type something....</h1>
}
if(loading) return <h1 className='w-full flex justify-center'>loadinng...</h1>
if(error) return <h1 className='w-full flex justify-center'>error..</h1>
  return <>
<div className='p-4 grid grid-cols-5 gap-4'>
        {result.map((item , idx)=>{
      return <div key={idx}>
      
         <ResultCard item = {item}/>
    
      </div>
    })}
</div>
  
  </>
}

export default Result
