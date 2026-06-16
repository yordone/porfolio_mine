import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '../../components/admin/AdminComponents';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { getCode } from 'country-list';
import './DashboardPage.css';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { session } = useAuth();
  
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!session?.user?.id) return;

      const [projectsRes, skillsRes, profileRes] = await Promise.all([
        supabase.from('projects').select('*').order('order', { ascending: true }),
        supabase.from('skills').select('*').order('order', { ascending: true }),
        supabase.from('profile').select('*').eq('id', session.user.id).maybeSingle()
      ]);

      if (projectsRes.data) setProjects(projectsRes.data);
      if (skillsRes.data) setSkills(skillsRes.data);
      if (profileRes.data) setProfile(profileRes.data);

      setLoading(false);
    }

    loadData();
  }, [session]);

  const publishedCount = projects.filter(p => p.published).length;
  
  const recentProjects = projects.slice(0, 4);

  const getLocationCode = (loc) => {
    if (!loc) return '--';
    const parts = loc.split(',');
    const country = parts[parts.length - 1].trim();
    
    const code = getCode(country);
    if (code) return code;
    
    return country.substring(0, 2).toUpperCase();
  };

  return (
    <>

      <div className="dashboard-stats">
        <StatCard
          label="Total Projects"
          value={projects.length}
          sub={`${publishedCount} published`}
        />
        <StatCard
          label="Skills"
          value={skills.length}
          sub="tools & skills listed"
        />
        <StatCard
          label="Status"
          value={profile.available !== false ? 'Available' : 'Busy'}
          sub="freelance availability"
        />
        <StatCard
          label="Location"
          value={getLocationCode(profile.location)}
          sub={profile.location || 'Not set'}
        />
      </div>


      <div className="dashboard-section">
        <p className="dashboard-section-title">Quick Actions</p>
        <div className="quick-actions">
          <button
            className="admin-btn primary"
            onClick={() => navigate('/admin/projects')}
          >
            + Add Project
          </button>
          <button
            className="admin-btn"
            onClick={() => navigate('/admin/profile')}
          >
            Edit Profile
          </button>
          <button
            className="admin-btn"
            onClick={() => navigate('/admin/skills')}
          >
            Manage Skills
          </button>
        </div>
      </div>


      <div className="dashboard-section">
        <p className="dashboard-section-title">Recent Projects</p>
        <div className="recent-projects">
          {recentProjects.length === 0 && !loading && (
            <p style={{ opacity: 0.5, fontSize: '14px' }}>No projects found.</p>
          )}
          {recentProjects.map((project, i) => (
            <div key={project.id} className="recent-project-row">
              <span className="recent-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="recent-name">{project.title}</span>
              <span className="recent-category">{project.category}</span>
              <span className="recent-year">{project.year}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
