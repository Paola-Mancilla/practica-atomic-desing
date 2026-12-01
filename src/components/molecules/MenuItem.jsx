import './MenuItem.css'

function MenuItem({ icon, label, onClick }) {
  return (
    <button className="menu-item" onClick={onClick}>
      <span className="menu-item__icon">{icon}</span>
      <span className="menu-item__label">{label}</span>
      <span className="menu-item__chevron">›</span>
    </button>
  )
}

export default MenuItem