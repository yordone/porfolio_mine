import { useState, useEffect } from 'react';
import { Modal, Toggle, useToast, FileDropzone } from '../../components/admin/AdminComponents';
import { supabase, uploadFile } from '../../lib/supabase';
import './ProjectsPage.css';

const emptyProject = {
  title: '',
  slug: '',
  category: '',
  year: new Date().getFullYear(),
  cover_url: '',
  description: '',
  tools: '',
  link: '',
  published: false,
};

export default function ProjectsPage() {
  const [projectList, setProjectList] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProject);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const toast = useToast();

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    const { data, error } = await supabase.from('projects').select('*').order('order', { ascending: true });
    if (data) setProjectList(data);
    if (error) toast('Error loading projects: ' + error.message, 'error');
  }

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyProject);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditingId(project.id);
    setForm({
      title: project.title || '',
      slug: project.slug || '',
      category: project.category || '',
      year: project.year || new Date().getFullYear(),
      cover_url: project.cover_url || '',
      description: project.description || '',
      tools: project.tools || '',
      link: project.link || '',
      published: project.published || false,
    });
    setModalOpen(true);
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title || !form.category || !form.slug) {
      toast('Please fill in title, slug, and category', 'error');
      return;
    }
    toast('Saving project...', 'info');

    const projectData = {
      ...form,
      order: editingId ? undefined : projectList.length + 1,
    };

    let error;
    if (editingId) {
      const res = await supabase.from('projects').update(projectData).eq('id', editingId);
      error = res.error;
    } else {
      const res = await supabase.from('projects').insert([projectData]);
      error = res.error;
    }

    if (error) {
      toast('Failed to save project: ' + error.message, 'error');
    } else {
      toast('Project saved successfully!', 'success');
      setModalOpen(false);
      loadProjects();
    }
  };

  const handleDelete = async (id) => {
    toast('Deleting project...', 'info');
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      toast('Failed to delete: ' + error.message, 'error');
    } else {
      toast('Project deleted.', 'success');
      setDeleteConfirm(null);
      loadProjects();
    }
  };

  const togglePublished = async (project) => {
    const newStatus = !project.published;
    setProjectList(prev => prev.map(p => p.id === project.id ? { ...p, published: newStatus } : p));
    const { error } = await supabase.from('projects').update({ published: newStatus }).eq('id', project.id);
    if (error) {
      toast('Error toggling status: ' + error.message, 'error');
      loadProjects(); // revert
    } else {
      toast(newStatus ? 'Project published' : 'Project hidden', 'success');
    }
  };



  return (
    <>
      <div className="page-header">
        <p className="page-subtitle">{projectList.length} project{projectList.length !== 1 ? 's' : ''}</p>
        <button className="admin-btn primary" onClick={openAdd}>+ Add Project</button>
      </div>

      {projectList.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet. Add your first one!</p>
          <button className="admin-btn primary" onClick={openAdd}>+ Add Project</button>
        </div>
      ) : (
        <div className="projects-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Project</th>
                <th>Category</th>
                <th>Year</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projectList.map((project, i) => (
                <tr key={project.id}>
                  <td style={{ opacity: 0.3, fontSize: '12px' }}>
                    {String(i + 1).padStart(2, '0')}
                  </td>
                  <td>
                    <div className="project-title-cell">{project.title}</div>
                    <div className="project-slug">/{project.slug}</div>
                  </td>
                  <td>
                    <span className="status-badge">{project.category}</span>
                  </td>
                  <td>{project.year}</td>
                  <td>
                    <Toggle
                      active={project.published}
                      onToggle={() => togglePublished(project)}
                      label={project.published ? 'Live' : 'Draft'}
                    />
                  </td>
                  <td>
                    <div className="actions">
                      <button className="admin-btn small" onClick={() => openEdit(project)}>Edit</button>
                      <button className="admin-btn small danger" onClick={() => setDeleteConfirm(project.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit Modal */}
      {modalOpen && (
        <Modal
          title={editingId ? 'Edit Project' : 'Add New Project'}
          onClose={() => setModalOpen(false)}
        >
          <form className="admin-form" onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Title</label>
              <input className="form-input" required value={form.title} onChange={(e) => updateField('title', e.target.value)} placeholder="Project name" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Slug</label>
                <input className="form-input" required value={form.slug} onChange={(e) => updateField('slug', e.target.value)} placeholder="auto-generated-from-title" />
              </div>
              <div className="form-group">
                <label className="form-label">Year</label>
                <input className="form-input" type="number" required value={form.year} onChange={(e) => updateField('year', parseInt(e.target.value) || '')} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <input className="form-input" required value={form.category} onChange={(e) => updateField('category', e.target.value)} placeholder="e.g. Branding, UI/UX" />
            </div>
            
            <div className="form-group">
              <label className="form-label">External Link (Optional)</label>
              <input className="form-input" value={form.link} onChange={(e) => updateField('link', e.target.value)} placeholder="https://..." />
            </div>



            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-textarea" required value={form.description} onChange={(e) => updateField('description', e.target.value)} rows={4} />
            </div>

            <div className="form-group">
              <label className="form-label">Tools (comma-separated)</label>
              <input className="form-input" required value={form.tools} onChange={(e) => updateField('tools', e.target.value)} placeholder="Figma, Illustrator, Photoshop" />
            </div>

            <Toggle active={form.published} onToggle={() => updateField('published', !form.published)} label={form.published ? 'Published' : 'Draft'} />

            <div className="form-actions">
              <button type="submit" className="admin-btn primary">
                {editingId ? 'Save Changes' : 'Add Project'}
              </button>
              <button type="button" className="admin-btn" onClick={() => setModalOpen(false)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <Modal title="Delete Project" onClose={() => setDeleteConfirm(null)}>
          <p style={{ marginBottom: '24px', opacity: 0.7 }}>Are you sure you want to delete this project? This action cannot be undone.</p>
          <div className="form-actions">
            <button className="admin-btn danger" onClick={() => handleDelete(deleteConfirm)}>Delete</button>
            <button className="admin-btn" onClick={() => setDeleteConfirm(null)}>Cancel</button>
          </div>
        </Modal>
      )}
    </>
  );
}
