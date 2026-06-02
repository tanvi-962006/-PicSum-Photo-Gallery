import axios from "axios"
import { useState,useEffect } from "react"
import Card from "./components/card"

const App = () => {
  const [pick, setPick] = useState([])
  const [index, setIndex] = useState(1)
  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setPick(response.data)
    console.log(response.data)
  }
  useEffect(() => {
    getData()
  }, [index])
 
  let load = <h3 className="text-gray-300 text-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold">Loding...</h3>
  if(pick.length>0){
    load = pick.map(function(e,idx){
       return <div key={idx}>
        <Card elem={e} />
      </div>
    })
  }
  
  return (
    <div className="bg-black text-xl h-screen text-white px-2 pt-8 overflow-auto ">
      <div className="pb-10">
        <h1 className="text-5xl font-semibold text-center text-indigo-200">PicSum Photo Gallery</h1>
        </div>
        <div className="flex flex-row justify-evenly flex-wrap overflow-auto gap-6 mx-12 h-[70%]">
          {load}
        </div>
        
        <div className="flex flex-row gap-5 justify-center mt-10 mb-4 items-center">
        <button onClick={()=>{(index>0)?setIndex(index-1):setIndex(0);setPick([])}} className="bg-cyan-600 px-6 py-2 rounded-2xl cursor-pointer active:scale-95 hover:bg-cyan-800">Prev</button>
        <h4 className="text-2xl font-semibold">Page {index}</h4>
        <button onClick={()=>{setIndex(index+1);setPick([])} } className="bg-cyan-600 px-6 py-2 rounded-2xl cursor-pointer active:scale-95 hover:bg-cyan-800">Next</button>
      </div>
      </div>
     
    
  )
}

export default App