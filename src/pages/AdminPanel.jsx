import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import StatsCard from '../components/StatsCard';
import RideCard from '../components/RideCard';
import { toast } from 'react-toastify';
import './AdminPanel.css';

const AdminPanel = ({ user, onLogout }) => {
  const [analytics, setAnalytics] = useState(null);
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [filter, setFilter] = useState('all');

  const API_BASE_URL = 'http://localhost:5000/api';

  useEffect(() => {
    console.log('AdminPanel mounted, user:', user);
    if (user?.role !== 'admin') {
      toast.error('Access denied. Admin privileges required.');
      onLogout();
      return;
    }
    fetchAnalytics();
    fetchRides();
  }, [user, onLogout, filter]);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/admin/analytics`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAnalytics(data.data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
      toast.error('Failed to load analytics');
    }
  };

  const fetchRides = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      let url = `${API_BASE_URL}/admin/rides`;
      if (filter !== 'all') {
        url = `${API_BASE_URL}/admin/rides/filter?status=${filter}`;
      }

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setRides(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching rides:', error);
      toast.error('Failed to load rides');
    } finally {
      setLoading(false);
    }
  };

  const handleRideAction = async (action, rideId) => {
    try {
      setActionLoading(true);
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}/admin/rides/${rideId}/${action}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        toast.success(`Ride ${action}d successfully`);
        fetchRides();
        fetchAnalytics();
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || `Failed to ${action} ride`);
      }
    } catch (error) {
      console.error(`Error ${action}ing ride:`, error);
      toast.error(`Failed to ${action} ride`);
    } finally {
      setActionLoading(false);
    }
  };

  const getStatsCards = () => {
    if (!analytics) return [];

    return [
      {
        title: 'Total Rides',
        value: analytics.totalRides,
        subtitle: 'All time',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="3" width="15" height="13" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
            <path d="M16 8h4l3 3v5a2 2 0 01-2 2h-2" stroke="currentColor" strokeWidth="2"/>
            <circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" strokeWidth="2"/>
            <circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" strokeWidth="2"/>
          </svg>
        ),
        color: 'primary'
      },
      {
        title: 'Pending Approval',
        value: analytics.pendingRides,
        subtitle: 'Requires action',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="2"/>
          </svg>
        ),
        color: 'warning'
      },
      {
        title: 'Approved Today',
        value: analytics.approvedToday,
        subtitle: 'Last 24 hours',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
        color: 'success',
        trend: { type: 'up', value: '+12%' }
      },
      {
        title: 'Active Users',
        value: analytics.activeUsers,
        subtitle: 'This month',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2"/>
            <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
          </svg>
        ),
        color: 'primary'
      }
    ];
  };

  return (
    <div className="admin-panel">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="admin-container">
        <div className="admin-header">
          <div className="header-content">
            <h1>Admin Dashboard</h1>
            <p>Manage and monitor all ride requests</p>
          </div>
          <div className="header-actions">
            <div className="filter-group">
              <label htmlFor="statusFilter">Filter by Status:</label>
              <select
                id="statusFilter"
                className="form-select"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Rides</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        {analytics && (
          <div className="stats-grid">
            {getStatsCards().map((stat, index) => (
              <StatsCard
                key={index}
                title={stat.title}
                value={stat.value}
                subtitle={stat.subtitle}
                icon={stat.icon}
                trend={stat.trend}
                color={stat.color}
              />
            ))}
          </div>
        )}

        <div className="rides-section">
          <div className="section-header">
            <h2>Ride Requests</h2>
            <div className="section-info">
              <span className="ride-count">
                {loading ? 'Loading...' : `${rides.length} ${filter === 'all' ? 'total' : filter} rides`}
              </span>
            </div>
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Loading rides...</p>
            </div>
          ) : rides.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="9" y1="9" x2="9.01" y2="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="15" y1="9" x2="15.01" y2="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <h3>No rides found</h3>
              <p>There are no {filter === 'all' ? '' : filter} rides to display.</p>
            </div>
          ) : (
            <div className="rides-grid">
              {rides.map((ride) => (
                <RideCard
                  key={ride._id}
                  ride={ride}
                  userRole="admin"
                  onAction={handleRideAction}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {actionLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p>Processing action...</p>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
