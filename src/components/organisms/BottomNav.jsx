import './BottomNav.css'

const tabs = [
  { id: 'home', icon: '🏠', label: 'Home' },
  { id: 'explore', icon: '🧭', label: 'Explore' },
  { id: 'saved', icon: '🔖', label: 'Saved' },
  { id: 'profile', icon: '👤', label: 'Profile' },
]

function BottomNav({ activeTab, onSelect }) {
  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`bottom-nav__item ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onSelect(tab.id)}
        >
          <span>{tab.icon}</span>
          <small>{tab.label}</small>
        </button>
      ))}
    </nav>
  )
}

export default BottomNav