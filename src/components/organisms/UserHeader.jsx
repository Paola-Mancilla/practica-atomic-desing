import Avatar from '../atoms/Avatar'
import './UserHeader.css'

function UserHeader({ name, email, onEdit }) {
  return (
    <section className="user-header">
      <div className="user-header__info">
        <Avatar initials="PM" />
        <div>
          <h2 className="user-header__name">{name}</h2>
          <p className="user-header__email">{email}</p>
        </div>
      </div>
      <button className="user-header__edit" onClick={onEdit} aria-label="Editar perfil">
        ✏️
      </button>
    </section>
  )
}

export default UserHeader