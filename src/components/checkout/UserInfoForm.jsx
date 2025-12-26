import React from 'react'

export default function UserInfoForm({ userInfo, onChange }) {
  const handleChange = (field, value) => onChange(prev => ({ ...prev, [field]: value }))

  return (
    <section className="user-info">
      <h3>Your details</h3>
      <label>
        Full name
        <input value={userInfo.name} onChange={(e) => handleChange('name', e.target.value)} required />
      </label>
      <label>
        Email
        <input type="email" value={userInfo.email} onChange={(e) => handleChange('email', e.target.value)} required />
      </label>
      <label>
        Membership ID
        <input value={userInfo.membershipId} onChange={(e) => handleChange('membershipId', e.target.value)} />
      </label>
    </section>
  )
}
