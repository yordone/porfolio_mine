import { useState, useEffect, useRef } from 'react';
import { useToast, FileDropzone } from '../../components/admin/AdminComponents';
import { supabase, uploadFile } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { profile as initialProfile } from '../../data/placeholder';

export default function ProfilePage() {
  const { session } = useAuth();
  const toast = useToast();
  const locationTimer = useRef(null);
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [form, setForm] = useState({
    name: initialProfile.name,
    logo: initialProfile.logo || 'YRDN',
    portrait: initialProfile.portrait || '',
    headline: initialProfile.headline,
    headlineAccent: initialProfile.headlineAccent,
    tagline: initialProfile.tagline,
    bio: initialProfile.bio,
    location: initialProfile.location,
    email: initialProfile.email,
    cvLink: initialProfile.cvLink || '',
    socialsLinkedin: initialProfile.socials?.linkedin || '',
    socialsInstagram: initialProfile.socials?.instagram || '',
    socialsGithub: initialProfile.socials?.github || '',
  });

  useEffect(() => {
    async function loadProfile() {
      if (!session?.user?.id) return;
      const { data, error } = await supabase.from('profile').select('*').eq('id', session.user.id).maybeSingle();
      if (data) {
        setForm(prev => ({
          ...prev,
          name: data.name || prev.name,
          portrait: data.portrait || prev.portrait,
          headline: data.headline || prev.headline,
          headlineAccent: data.headlineAccent || prev.headlineAccent,
          tagline: data.tagline || prev.tagline,
          bio: data.bio || prev.bio,
          location: data.location || prev.location,
          email: data.email || prev.email,
          cvLink: data.cvLink || prev.cvLink,
          socialsLinkedin: data.socials?.linkedin || prev.socialsLinkedin,
          socialsInstagram: data.socials?.instagram || prev.socialsInstagram,
          socialsGithub: data.socials?.github || prev.socialsGithub,
        }));
      }
    }
    loadProfile();
  }, [session]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handlePortraitDrop = async (file) => {
    toast('Uploading portrait...', 'info');
    try {
      const url = await uploadFile(file, 'portraits');
      updateField('portrait', url);
      toast('Profile photo uploaded!', 'success');
    } catch (err) {
      toast('Upload failed: ' + err.message, 'error');
    }
  };

  const handleCVDrop = async (file) => {
    toast('Uploading CV...', 'info');
    try {
      const url = await uploadFile(file, 'cv');
      updateField('cvLink', url);
      toast('CV uploaded!', 'success');
    } catch (err) {
      toast('Upload failed: ' + err.message, 'error');
    }
  };

  const handleLocationChange = (e) => {
    const val = e.target.value;
    updateField('location', val);
    
    if (locationTimer.current) clearTimeout(locationTimer.current);
    
    if (val.length < 3) {
      setLocationSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    locationTimer.current = setTimeout(async () => {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(val)}&limit=5`);
        const data = await res.json();
        setLocationSuggestions(data);
        setShowSuggestions(true);
      } catch (err) {
        console.error(err);
      }
    }, 400);
  };

  const selectLocation = (sug) => {
    // Simplify the location string by taking the most significant parts to keep it clean
    const parts = sug.display_name.split(',').map(p => p.trim());
    let shortName = sug.display_name;
    if (parts.length > 3) {
      shortName = `${parts[0]}, ${parts[parts.length - 2]}, ${parts[parts.length - 1]}`;
    }
    updateField('location', shortName);
    setShowSuggestions(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    toast('Saving profile...', 'info');
    const { error } = await supabase.from('profile').upsert({
      id: session.user.id,
      name: form.name,
      logo: form.logo,
      portrait: form.portrait,
      headline: form.headline,
      "headlineAccent": form.headlineAccent,
      tagline: form.tagline,
      bio: form.bio,
      location: form.location,
      email: form.email,
      "cvLink": form.cvLink,
      socials: {
        linkedin: form.socialsLinkedin,
        instagram: form.socialsInstagram,
        github: form.socialsGithub
      }
    });

    if (error) {
      toast('Failed to save: ' + error.message, 'error');
    } else {
      toast('Profile saved successfully to Supabase!', 'success');
    }
  };

  return (
    <>
      <div className="page-header">
        <p className="page-subtitle">Update your personal information</p>
      </div>

      <form className="admin-form" onSubmit={handleSave}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" required value={form.name} onChange={e => updateField('name', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Logo Text</label>
            <input className="form-input" required value={form.logo} onChange={e => updateField('logo', e.target.value)} placeholder="YRDN" />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Headline</label>
          <textarea
            className="form-textarea"
            value={form.headline}
            onChange={(e) => updateField('headline', e.target.value)}
            rows={3}
            placeholder="Designing\nclarity\nfrom\ncomplexity."
          />
          <span style={{ fontSize: '11px', opacity: 0.35 }}>
            Use line breaks for multi-line display
          </span>
        </div>

        <div className="form-group">
          <label className="form-label">Headline Accent Word</label>
          <input
            className="form-input"
            value={form.headlineAccent}
            onChange={(e) => updateField('headlineAccent', e.target.value)}
            placeholder="Which word to style in accent color"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Tagline</label>
          <textarea
            className="form-textarea"
            value={form.tagline}
            onChange={(e) => updateField('tagline', e.target.value)}
            rows={2}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Bio</label>
          <textarea
            className="form-textarea"
            value={form.bio}
            onChange={(e) => updateField('bio', e.target.value)}
            rows={4}
          />
        </div>

        <div className="form-group" style={{ position: 'relative' }}>
          <label className="form-label">Location</label>
          <input
            className="form-input"
            value={form.location}
            onChange={handleLocationChange}
            onFocus={() => {
              if (locationSuggestions.length > 0) setShowSuggestions(true);
            }}
            onBlur={() => {
              setTimeout(() => setShowSuggestions(false), 200);
            }}
            placeholder="Start typing to search locations..."
          />
          {showSuggestions && locationSuggestions.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: '#fff',
              border: '1px solid #e1dcd0',
              borderTop: 'none',
              zIndex: 10,
              maxHeight: '200px',
              overflowY: 'auto',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
            }}>
              {locationSuggestions.map((sug, idx) => (
                <div 
                  key={idx}
                  onClick={() => selectLocation(sug)}
                  style={{
                    padding: '10px 12px',
                    cursor: 'pointer',
                    borderBottom: '1px solid #f0eee5',
                    fontSize: '13px',
                    color: '#333'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#f9f8f4'}
                  onMouseLeave={(e) => e.target.style.background = 'transparent'}
                >
                  {sug.display_name}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Profile Photo</label>
          <FileDropzone 
            onFileDrop={handlePortraitDrop} 
            accept="image/*" 
            label="Upload Profile Photo" 
            currentFile={form.portrait} 
          />
        </div>

        <div className="form-group">
          <label className="form-label">CV Document</label>
          <FileDropzone 
            onFileDrop={handleCVDrop} 
            accept=".pdf" 
            label="Upload CV (PDF)" 
            currentFile={form.cvLink} 
          />
        </div>

        <div className="form-group">
          <label className="form-label">LinkedIn URL</label>
          <input
            className="form-input"
            value={form.socialsLinkedin}
            onChange={(e) => updateField('socialsLinkedin', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Instagram URL</label>
          <input
            className="form-input"
            value={form.socialsInstagram}
            onChange={(e) => updateField('socialsInstagram', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">GitHub URL</label>
          <input
            className="form-input"
            value={form.socialsGithub}
            onChange={(e) => updateField('socialsGithub', e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="admin-btn primary">Save Changes</button>
        </div>
      </form>
    </>
  );
}
