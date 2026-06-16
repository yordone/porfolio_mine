import { useState, useEffect } from 'react';
import { useToast } from '../../components/admin/AdminComponents';
import { supabase } from '../../lib/supabase';
import './SkillsPage.css';

const CATEGORIES = [
  'FRONTEND',
  'BACKEND',
  'DATABASE',
  'DESIGN TOOLS',
  'UI/UX',
  'TOOLS & PLATFORM'
];

export default function SkillsPage() {
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const toast = useToast();

  useEffect(() => {
    loadSkills();
  }, []);

  async function loadSkills() {
    const { data, error } = await supabase.from('skills').select('*').order('order', { ascending: true });
    if (data) setSkills(data);
    if (error) toast('Error loading skills: ' + error.message, 'error');
  }

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;

    toast('Adding skill...', 'info');
    const skillData = {
      name: `${selectedCategory}::${newSkill.trim()}`,
      order: skills.length + 1,
    };

    const { error } = await supabase.from('skills').insert([skillData]);
    if (error) {
      toast('Failed to add: ' + error.message, 'error');
    } else {
      toast('Skill added', 'success');
      setNewSkill('');
      loadSkills();
    }
  };

  const handleDelete = async (id) => {
    toast('Deleting skill...', 'info');
    const { error } = await supabase.from('skills').delete().eq('id', id);
    if (error) {
      toast('Failed to delete: ' + error.message, 'error');
    } else {
      toast('Skill deleted', 'success');
      loadSkills();
    }
  };

  return (
    <>
      <div className="page-header">
        <p className="page-subtitle">Manage your tools & skills</p>
      </div>

      <div className="skills-layout">
        <div className="skills-list">
          {skills.length === 0 && <div className="empty-state">No skills added yet.</div>}
          {CATEGORIES.map(cat => {
            const catSkills = skills.filter(s => {
              if (s.name.includes('::')) return s.name.startsWith(cat + '::');
              // fallback if a skill doesn't have a category
              return cat === 'TOOLS & PLATFORM' && !s.name.includes('::');
            });

            if (catSkills.length === 0) return null;

            return (
              <div key={cat} className="skill-category-group" style={{ marginBottom: '24px', width: '100%' }}>
                <h3 style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '1px', color: '#888', marginBottom: '12px', width: '100%' }}>
                  {cat}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {catSkills.map((skill) => {
                    const displayName = skill.name.includes('::') ? skill.name.split('::')[1] : skill.name;
                    return (
                      <div key={skill.id} className="skill-item">
                        <span className="skill-name">{displayName}</span>
                        <button
                          type="button"
                          className="skill-delete"
                          onClick={() => handleDelete(skill.id)}
                          aria-label="Delete skill"
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <form className="skills-form" onSubmit={handleAdd}>
          <div className="form-group">
            <label className="form-label">Add a new skill</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <select 
                className="form-input" 
                style={{ flex: 1, minWidth: '150px' }}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input
                className="form-input"
                style={{ flex: 2, minWidth: '200px' }}
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="e.g. React.js, Figma, Docker"
              />
              <button
                type="submit"
                className="admin-btn primary"
                disabled={!newSkill.trim()}
              >
                Add
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
