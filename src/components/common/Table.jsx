import React from 'react';
import Loader from './Loader';

/**
 * Reusable Table Component
 * @param {Object} props
 * @param {Array} props.headers - Array of header strings
 * @param {Array} props.data - Array of row data objects
 * @param {Function} props.renderRow - Row renderer function
 * @param {boolean} [props.loading=false] - Loading state
 * @param {string} [props.emptyMessage='No records found.'] - Fallback message
 * @param {Object} [props.pagination] - Pagination options
 * @param {number} props.pagination.currentPage - Current active page number
 * @param {number} props.pagination.totalPages - Total pages count
 * @param {number} props.pagination.totalItems - Total items count
 * @param {Function} props.pagination.onPageChange - Handler for page transition click
 */
const Table = ({
  headers,
  data = [],
  renderRow,
  loading = false,
  emptyMessage = 'No records found.',
  pagination
}) => {
  return (
    <div className="table-wrapper animate-slide-up">
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              {headers.map((header, idx) => (
                <th key={idx}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={headers.length}>
                  <Loader text="Loading data..." />
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={headers.length} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-secondary)' }}>
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((item, index) => renderRow(item, index))
            )}
          </tbody>
        </table>
      </div>
      
      {pagination && pagination.totalPages > 1 && (
        <div className="pagination">
          <div>
            Showing Page <strong>{pagination.currentPage}</strong> of <strong>{pagination.totalPages}</strong> ({pagination.totalItems} entries)
          </div>
          <div className="pagination-buttons">
            <button
              className="btn btn-outline"
              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage <= 1}
            >
              Previous
            </button>
            <button
              className="btn btn-outline"
              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage >= pagination.totalPages}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Table;
