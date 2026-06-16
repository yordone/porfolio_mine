import { useState, useEffect } from 'react';
import { Toggle, useToast } from '../../components/admin/AdminComponents';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import './SettingsPage.css';

export default function SettingsPage() {
  const { session } = useAuth();
  const [available, setAvailable] = useState(true);
  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirm: '',
  });
  const toast = useToast();

  useEffect(() => {
    async function loadStatus() {
      if (!session?.user?.id) return;
      const { data } = await supabase.from('profile').select('available').eq('id', session.user.id).maybeSingle();
      if (data && data.available !== undefined) {
        setAvailable(data.available);
      }
    }
    loadStatus();
  }, [session]);

  const handleAvailabilityToggle = async () => {
    const newStatus = !available;
    setAvailable(newStatus); // Optimistic UI update
    
    if (session?.user?.id) {
      const { error } = await supabase.from('profile').update({ available: newStatus }).eq('id', session.user.id);
      if (error) {
        toast('Error updating status: ' + error.message, 'error');
        setAvailable(!newStatus); // Revert on error
      } else {
        toast(newStatus ? 'Status set to available' : 'Status set to unavailable', 'success');
      }
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (!passwords.current || !passwords.newPass) {
      toast('Please fill all password fields', 'error');
      return;
    }
    if (passwords.newPass !== passwords.confirm) {
      toast('New passwords do not match', 'error');
      return;
    }

    toast('Updating password...', 'info');

    // Verify current password first
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: session.user.email,
      password: passwords.current,
    });

    if (signInError) {
      toast('Current password is incorrect', 'error');
      return;
    }

    // Update to new password
    const { error: updateError } = await supabase.auth.updateUser({
      password: passwords.newPass
    });

    if (updateError) {
      toast('Failed to update password: ' + updateError.message, 'error');
    } else {
      toast('Password updated successfully!', 'success');
      setPasswords({ current: '', newPass: '', confirm: '' });
    }
  };

  return (
    <>
      {/* Availability */}
      <div className="settings-section">
        <h2 className="settings-section-title">Availability Status</h2>
        <p className="settings-section-desc">
          Controls the "Available for freelance" indicator shown on your portfolio navbar.
        </p>
        <Toggle
          active={available}
          onToggle={handleAvailabilityToggle}
          label={available ? 'Available for freelance' : 'Currently unavailable'}
        />
      </div>

      <div className="settings-divider" />

      {/* Password */}
      <div className="settings-section">
        <h2 className="settings-section-title">Change Password</h2>
        <p className="settings-section-desc">
          Update your admin dashboard password.
        </p>
        <form className="admin-form" onSubmit={handlePasswordChange}>
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input
              className="form-input"
              type="password"
              value={passwords.current}
              onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))}
              autoComplete="current-password"
            />
          </div>
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              className="form-input"
              type="password"
              value={passwords.newPass}
              onChange={(e) => setPasswords((p) => ({ ...p, newPass: e.target.value }))}
              autoComplete="new-password"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input
              className="form-input"
              type="password"
              value={passwords.confirm}
              onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
              autoComplete="new-password"
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="admin-btn primary">Update Password</button>
          </div>
        </form>
      </div>


    </>
  );
}
