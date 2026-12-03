import { useState } from 'react'
import ProfileTemplate from '../components/templates/ProfileTemplate'
import UserHeader from '../components/organisms/UserHeader'
import MenuList from '../components/organisms/MenuList'
import Button from '../components/atoms/Button'
import BottomNav from '../components/organisms/BottomNav'

function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <ProfileTemplate
      header={
        <UserHeader
          name="Paola Mancilla"
          email="paola@ejemplo.com"
          onEdit={() => alert('Editar perfil')}
        />
      }
      body={
        <>
          <MenuList />
          <Button variant="danger" onClick={() => alert('Sesión cerrada')}>
            🚪 Log out
          </Button>
        </>
      }
      footer={<BottomNav activeTab={activeTab} onSelect={setActiveTab} />}
    />
  )
}

export default ProfilePage