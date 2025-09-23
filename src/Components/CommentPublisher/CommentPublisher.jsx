import './Commentpublisher.module.css'
const Commentpublisher = ({ publisher, createdAt }) => {
  function getRandomColor() {
    const colors = [
      'bg-red-500',
      'bg-yellow-500',
      'bg-green-500',
      'bg-blue-500',
      'bg-indigo-500',
      'bg-purple-500',
      'bg-pink-500'
    ];
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
  }
  return (
    <div id='post-header' className='container flex justify-between items-center'>
      {/* Left side */}
      <div className='flex gap-2 items-center'>
        <div className="avatar overflow-auto rounded-full size-10">
          {publisher.photo.includes('undefined') ? <div className={`w-full h-full flex ${getRandomColor()} text-2xl font-bold pt-0.5 items-center text-center`}> {publisher.name[0].toUpperCase()} </div> : <img src={publisher.photo} />}
        </div>
        {/* Contains name and time */}
        <div className='flex items-end gap-4'>
          <h4 className='font-bold text-xl'>{publisher.name}</h4>
          <span className='dark:text-gray-300' >{createdAt.substring(0, createdAt.lastIndexOf('-'))}</span>
        </div>
      </div>
      {/* Dropdown for post settings */}
      <div className="dropdown">
        <div tabIndex={0} role="button" className="btn btn-ghost flex items-center text-2xl p-2 hover:bg-gray-400/5 hover:border-1"><i className="fa-solid fa-ellipsis"></i></div>
        <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm darl:bg-slate-700">
          <li className='hover:text-sky-600'>
            <a>
              Report
              <i className="fa-solid fa-flag"></i>
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Commentpublisher