import './ProfileTemplate.css'

function ProfileTemplate({ header, body, footer }) {
  return (
    <div className="profile-template">
      <header className="profile-template__top">
        <h1>Profile</h1>
      </header>
      <main className="profile-template__content">
        {header}
        {body}
      </main>
      {footer}
    </div>
  )
}

export default ProfileTemplate