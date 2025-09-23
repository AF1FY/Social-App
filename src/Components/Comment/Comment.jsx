import './Comment.module.css'
import Commentpublisher from '../Commentpublisher/Commentpublisher'
const Comment = ({ publisher, createdAt, content }) => {
  return (
    <div className='bg-white dark:bg-gray-900 rounded-md container my-4 px-4 py-6'>
      <Commentpublisher publisher={publisher} createdAt={createdAt} />
      <p className='prose mt-4'>{content}</p>
    </div>
  )
}

export default Comment