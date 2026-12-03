import './Avatar.css'

function Avatar({ initials = 'PM' }) {
  return <div className="avatar">{initials}</div>
}

export default Avatar
