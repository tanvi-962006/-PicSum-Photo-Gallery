

const card = ({ elem }) => {
  return (
    <>
    <div className="flex flex-col gap-3" >
        <img className=" hover:scale-95 transition ease-in-out duration-300 w-55 object-cover h-50  rounded-2xl cursor-pointer" onClick={()=>(window.open(elem.url))} src={elem.download_url} alt="" />
        <p className="text-white font-semibold text-center">{elem.author}</p>
    </div>
    </>
  )
}

export default card