const ProgramTile = ({ image, text }) => {
  return (
    <div className="bg-n-1 rounded-lg w-auto h-auto order-2 border-n-8 p-8 shadow-sm flex flex-col justify-center items-center gap-2">
      <img src={image} className="rounded-lg w-7/10 h-3/10"></img>
      <p className="font-sm">{text}</p>
    </div>
  )
}

