import './index.css'

const ListCard = props => {
  const {projectDetails} = props
  const {name, imageUrl} = projectDetails

  return (
    <li>
      <img src={imageUrl} alt={name} className="image" />
      <p className="name">{name}</p>
    </li>
  )
}

export default ListCard
