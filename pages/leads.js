import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

export default function Leads() {
  const { user, token } = useAuth();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'New'
  });

  useEffect(() => {
    if (token) {
      fetchLeads();
    }
  }, [token]);

  const fetchLeads = async () => {
    try {
      const response = await fetch('/api/leads', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setLeads(data);
      }
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingLead ? `/api/leads/${editingLead.id}` : '/api/leads';
      const method = editingLead ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        await fetchLeads();
        setShowModal(false);
        setEditingLead(null);
        setFormData({ name: '', email: '', phone: '', status: 'New' });
      }
    } catch (error) {
      console.error('Error saving lead:', error);
    }
  };

  const handleEdit = (lead) => {
    setEditingLead(lead);
    setFormData({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      status: lead.status
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      try {
        const response = await fetch(`/api/leads/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          await fetchLeads();
        }
      } catch (error) {
        console.error('Error deleting lead:', error);
      }
    }
  };

  const handleConvert = async (lead) => {
    const title = prompt(`Enter opportunity title for ${lead.name}:`, `${lead.name} - Opportunity`);
    const value = prompt('Enter opportunity value:', '0');
    
    if (title) {
      try {
        const response = await fetch(`/api/leads/${lead.id}/convert`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ title, value: parseFloat(value) || 0 })
        });
        
        if (response.ok) {
          await fetchLeads();
          alert('Lead converted to opportunity successfully!');
        }
      } catch (error) {
        console.error('Error converting lead:', error);
      }
    }
  };

  if (!user) return null;

  return (
    <>
      <Head>
        <title>Leads - Mini CRM</title>
        <meta name="description" content="Manage your sales leads and convert them to opportunities." />
      </Head>
      <Layout>
        <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Leads</h2>
          <button 
            onClick={() => setShowModal(true)} 
            className="btn btn-primary"
          >
            Add Lead
          </button>
        </div>

        {loading ? (
          <p>Loading leads...</p>
        ) : (
          <div className="table-container">
            <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => (
                <tr key={lead.id}>
                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.status}</td>
                  <td>
                    <button 
                      onClick={() => handleEdit(lead)} 
                      className="btn btn-sm btn-secondary"
                      style={{ marginRight: '8px' }}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(lead.id)} 
                      className="btn btn-sm btn-danger"
                      style={{ marginRight: '8px' }}
                    >
                      Delete
                    </button>
                    {lead.status !== 'Qualified' && (
                      <button 
                        onClick={() => handleConvert(lead)} 
                        className="btn btn-sm btn-success"
                      >
                        Convert
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingLead ? 'Edit Lead' : 'Add Lead'}</h3>
              <button 
                onClick={() => {
                  setShowModal(false);
                  setEditingLead(null);
                  setFormData({ name: '', email: '', phone: '', status: 'New' });
                }} 
                className="close"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  className="form-control"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">
                {editingLead ? 'Update' : 'Create'} Lead
              </button>
            </form>
          </div>
        </div>
      )}
      </Layout>
    </>
  );
}