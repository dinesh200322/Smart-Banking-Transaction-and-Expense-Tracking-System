import React, { useState, useMemo } from 'react';
import { Search, Filter, ShieldAlert, BadgeAlert, FileSpreadsheet } from 'lucide-react';
import { useBank } from '../../context/BankContext';
import Card from '../../components/common/Card';

const AuditLog = () => {
  const { auditLogs } = useBank();
  
  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Filter logs
  const filteredLogs = useMemo(() => {
    let list = [...auditLogs];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (log) =>
          log.action.toLowerCase().includes(q) ||
          log.details.toLowerCase().includes(q) ||
          log.userEmail.toLowerCase().includes(q) ||
          log.id.toLowerCase().includes(q)
      );
    }

    if (filterType !== 'all') {
      list = list.filter((log) => log.type === filterType);
    }

    return list;
  }, [auditLogs, searchTerm, filterType]);

  return (
    <div className="animate-fade-in" style={{ maxWidth: '850px', margin: '0 auto' }}>
      {/* Title */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          System Audit Timeline
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Chronological record of transactions, client creations, security alerts, and balance shifts.
        </p>
      </div>

      {/* Toolbar filters */}
      <Card variant="default" style={{ marginBottom: '2rem', padding: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flexGrow: 1, minWidth: '240px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }}>
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder="Search logs by action, details, actor email..."
              className="form-control"
              style={{ paddingLeft: '40px' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Severity:</span>
            <select
              className="form-control select-control"
              style={{ width: '130px', padding: '8px 12px' }}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Events</option>
              <option value="info">Info (Default)</option>
              <option value="warning">Warning (CRUD)</option>
              <option value="danger">Danger (Alerts)</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Timeline UI */}
      {filteredLogs.length === 0 ? (
        <Card variant="default" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>No audit timeline matches.</span>
        </Card>
      ) : (
        <div className="timeline">
          {filteredLogs.map((log) => {
            let itemClass = 'timeline-item';
            if (log.type === 'warning') itemClass = 'timeline-item audit-warning';
            if (log.type === 'danger') itemClass = 'timeline-item audit-danger';

            return (
              <div key={log.id} className={itemClass}>
                <span className="timeline-marker"></span>
                <div className="timeline-content">
                  <span className="timeline-time">
                    {new Date(log.timestamp).toLocaleString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit'
                    })}
                  </span>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                    <h4 className="timeline-title" style={{ color: log.type === 'danger' ? 'var(--danger)' : log.type === 'warning' ? 'var(--warning)' : 'var(--text-primary)' }}>
                      {log.action}
                    </h4>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                      Actor: {log.userEmail}
                    </span>
                  </div>
                  
                  <p className="timeline-desc">{log.details}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AuditLog;
