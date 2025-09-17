import React from 'react'

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'))

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h2>Welcome to Dashboard!</h2>
      {user && (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <img src={user.picture} alt="Profile" />
        </div>
      )}
    </div>
  )
}

export default Dashboard
