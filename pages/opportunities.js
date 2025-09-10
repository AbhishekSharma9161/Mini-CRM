import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

export default function Opportunities() {
  const { user, token } = useAuth();
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingOpp, setEditingOpp] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    value: '',
    stage: 'Discovery'
  });

  useEffect(() => {
    if (token) {
      fetchOpportunities();
    }
  }, [token]);

  const fetchOpportunities = async () => {
    try {
      const response = await fetch('/api/opportunities', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setOpportunities(data);
      }
    } catch (error) {
      console.error('Error fetching opportunities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingOpp ? `/api/opportunities/${editingOpp.id}` : '/api/opportunities';
      const method = editingOpp ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          value: parseFloat(formData.value) || 0
        })
      });

      if (response.ok) {
        await fetchOpportunities();
        setShowModal(false);
        setEditingOpp(null);
        setFormData({ title: '', value: '', stage: 'Discovery' });
      }
    } catch (error) {
      console.error('Error saving opportunity:', error);
    }
  };

  const handleEdit = (opp) => {
    setEditingOpp(opp);
    setFormData({
      title: opp.title,
      value: opp.value.toString(),
      stage: opp.stage
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this opportunity?')) {
      try {
        const response = await fetch(`/api/opportunities/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          await fetchOpportunities();
        }
      } catch (error) {
        console.error('Error deleting opportunity:', error);
      }
    }
  };

  const handleStageChange = async (opp, newStage) => {
    try {
      const response = await fetch(`/api/opportunities/${opp.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...opp,
          stage: newStage
        })
      });
      
      if (response.ok) {
        await fetchOpportunities();
      }
    } catch (error) {
      console.error('Error updating opportunity stage:', error);
    }
  };

  if (!user) return null;

  return (
    <>
      <Head>
        <title>Opportunities - Mini CRM</title>
        <meta name="description" content="Track and manage your sales opportunities through the pipeline." />
      </Head>
      <Layout>
        <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Opportunities</h2>
          <button 
            onClick={() => setShowModal(true)} 
            className="btn btn-primary"
          >
            Add Opportunity
          </button>
        </div>

        {loading ? (
          <p>Loading opportunities...</p>
        ) : (
          <div className="table-container">
            <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Value</th>
                <th>Stage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {opportunities.map(opp => (
                <tr key={opp.id}>
                  <td>{opp.title}</td>
                  <td>${opp.value.toLocaleString()}</td>
                  <td>
                    <select
                      value={opp.stage}
                      onChange={(e) => handleStageChange(opp, e.target.value)}
                      className="form-control"
                      style={{ width: 'auto', display: 'inline-block' }}
                    >
                      <option value="Discovery">Discovery</option>
                      <option value="Proposal">Proposal</option>
                      <option value="Won">Won</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </td>
                  <td>
                    <button 
                      onClick={() => handleEdit(opp)} 
                      className="btn btn-sm btn-secondary"
                      style={{ marginRight: '8px' }}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(opp.id)} 
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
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
              <h3>{editingOpp ? 'Edit Opportunity' : 'Add Opportunity'}</h3>
              <button 
                onClick={() => {
                  setShowModal(false);
                  setEditingOpp(null);
                  setFormData({ title: '', value: '', stage: 'Discovery' });
                }} 
                className="close"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Value</label>
                <input
                  type="number"
                  className="form-control"
                  value={formData.value}
                  onChange={(e) => setFormData({...formData, value: e.target.value})}
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="form-group">
                <label>Stage</label>
                <select
                  className="form-control"
                  value={formData.stage}
                  onChange={(e) => setFormData({...formData, stage: e.target.value})}
                >
                  <option value="Discovery">Discovery</option>
                  <option value="Proposal">Proposal</option>
                  <option value="Won">Won</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">
                {editingOpp ? 'Update' : 'Create'} Opportunity
              </button>
            </form>
          </div>
        </div>
      )}
      </Layout>
    </>
  );
}