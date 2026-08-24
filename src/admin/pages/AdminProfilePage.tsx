import React, { useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { User, Lock, Mail, Loader2 } from 'lucide-react';
import adminApi from '../services/adminApi';

export const AdminProfilePage: React.FC = () => {
  const { adminUser } = useAdminAuth();
  
  const [name, setName] = useState(adminUser?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });
  
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdatingProfile(true);
    setProfileMessage({ type: '', text: '' });

    try {
      await adminApi.put('/profile', { name });
      setProfileMessage({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err: any) {
      setProfileMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdatingPassword(true);
    setPasswordMessage({ type: '', text: '' });

    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'New passwords do not match.' });
      setUpdatingPassword(false);
      return;
    }
    
    if (newPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: 'Password must be at least 8 characters long.' });
      setUpdatingPassword(false);
      return;
    }

    try {
      await adminApi.put('/change-password', { currentPassword, newPassword });
      setPasswordMessage({ type: 'success', text: 'Password changed successfully.' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setPasswordMessage({ type: 'error', text: err.response?.data?.message || 'Failed to change password.' });
    } finally {
      setUpdatingPassword(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-heading font-semibold text-text-primary">Admin Profile</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Manage your account settings and password.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Profile Information */}
        <div className="md:col-span-1">
          <h2 className="text-xl font-heading font-medium leading-6 text-text-primary">Personal Information</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Update your name associated with the admin account. Email cannot be changed.
          </p>
        </div>
        
        <div className="md:col-span-2">
          <form onSubmit={handleUpdateProfile} className="bg-bg-card shadow-sm border border-border-light rounded-2xl p-6">
            
            {profileMessage.text && (
              <div className={`mb-4 p-3 rounded-md text-sm font-medium ${
                profileMessage.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
              }`}>
                {profileMessage.text}
              </div>
            )}

            <div className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium leading-6 text-text-primary">
                  Email Address
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Mail className="h-5 w-5 text-text-muted" aria-hidden="true" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    disabled
                    value={adminUser?.email || ''}
                    className="block w-full rounded-md border-0 py-2 pl-10 text-text-muted bg-bg-secondary ring-1 ring-inset ring-border-medium sm:text-sm sm:leading-6 cursor-not-allowed"
                  />
                </div>
                <p className="mt-1 text-xs text-text-secondary">Your role: <span className="capitalize font-semibold text-text-primary">{adminUser?.role}</span></p>
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium leading-6 text-text-primary">
                  Full Name
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <User className="h-5 w-5 text-text-muted" aria-hidden="true" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full rounded-md border-0 py-2 pl-10 text-text-primary shadow-sm ring-1 ring-inset ring-border-medium placeholder:text-text-muted focus:ring-2 focus:ring-inset focus:ring-accent-gold sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex items-center justify-end">
              <button
                type="submit"
                disabled={updatingProfile}
                className="inline-flex items-center gap-2 rounded-lg bg-accent-gold px-6 py-2.5 text-[0.8rem] tracking-[0.05em] uppercase font-semibold text-white shadow-sm hover:bg-accent-gold-hover disabled:opacity-50 transition-colors"
              >
                {updatingProfile ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Password */}
        <div className="md:col-span-1 pt-8 md:pt-0 border-t md:border-t-0 border-border-light">
          <h2 className="text-xl font-heading font-medium leading-6 text-text-primary">Change Password</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Ensure your account is using a long, random password to stay secure.
          </p>
        </div>
        
        <div className="md:col-span-2 pt-8 md:pt-0 border-t md:border-t-0 border-border-light">
          <form onSubmit={handleUpdatePassword} className="bg-bg-card shadow-sm border border-border-light rounded-2xl p-6">
            
            {passwordMessage.text && (
              <div className={`mb-4 p-3 rounded-md text-sm font-medium ${
                passwordMessage.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
              }`}>
                {passwordMessage.text}
              </div>
            )}

            <div className="space-y-6">
              <div>
                <label htmlFor="currentPassword" className="block text-sm font-medium leading-6 text-text-primary">
                  Current Password
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Lock className="h-5 w-5 text-text-muted" aria-hidden="true" />
                  </div>
                  <input
                    type="password"
                    name="currentPassword"
                    id="currentPassword"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="block w-full rounded-md border-0 py-2 pl-10 text-text-primary shadow-sm ring-1 ring-inset ring-border-medium focus:ring-2 focus:ring-inset focus:ring-accent-gold sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="newPassword" className="block text-sm font-medium leading-6 text-text-primary">
                  New Password
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Lock className="h-5 w-5 text-text-muted" aria-hidden="true" />
                  </div>
                  <input
                    type="password"
                    name="newPassword"
                    id="newPassword"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="block w-full rounded-md border-0 py-2 pl-10 text-text-primary shadow-sm ring-1 ring-inset ring-border-medium focus:ring-2 focus:ring-inset focus:ring-accent-gold sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium leading-6 text-text-primary">
                  Confirm New Password
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Lock className="h-5 w-5 text-text-muted" aria-hidden="true" />
                  </div>
                  <input
                    type="password"
                    name="confirmPassword"
                    id="confirmPassword"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="block w-full rounded-md border-0 py-2 pl-10 text-text-primary shadow-sm ring-1 ring-inset ring-border-medium focus:ring-2 focus:ring-inset focus:ring-accent-gold sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex items-center justify-end">
              <button
                type="submit"
                disabled={updatingPassword}
                className="inline-flex items-center gap-2 rounded-lg bg-accent-gold px-6 py-2.5 text-[0.8rem] tracking-[0.05em] uppercase font-semibold text-white shadow-sm hover:bg-accent-gold-hover disabled:opacity-50 transition-colors"
              >
                {updatingPassword ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Updating...</>
                ) : (
                  'Change Password'
                )}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};
