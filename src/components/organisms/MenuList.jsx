import MenuItem from '../molecules/MenuItem'
import './MenuList.css'

const items = [
  { icon: '🌐', label: 'Language' },
  { icon: '💬', label: 'Feedback' },
  { icon: '⭐', label: 'Rate us' },
  { icon: '⬆️', label: 'New Version' },
]

function MenuList() {
  return (
    <div className="menu-list">
      {items.map((item) => (
        <MenuItem key={item.label} icon={item.icon} label={item.label} />
      ))}
    </div>
  )
}

export default MenuList