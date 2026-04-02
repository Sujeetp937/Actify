import React, { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import * as XLSX from 'xlsx';
import { setFilter, setSort, deleteAccount } from '../store/accountsSlice';
import '../styles/AccountTable.css';

/** Column definitions shared with the table header */
export const COLUMNS = [
  { key: 'accountName', label: 'Account Name' },
  { key: 'email',       label: 'Email' },
  { key: 'phone',       label: 'Phone No.' },
  { key: 'website',     label: 'Website' },
  { key: 'industry',    label: 'Industry' },
  { key: 'accountStatus', label: 'Account Status' },
  { key: 'remark',     label: 'Remark' },
];

const PER_PAGE = 10;

/**
 * Applies global text filter across all column values.
 */
function applyFilter(data, filter) {
  if (!filter.trim()) return data;
  const q = filter.toLowerCase();
  return data.filter((row) =>
    Object.values(row).join(' ').toLowerCase().includes(q)
  );
}

/**
 * Sorts an array of account objects by the given column key and direction.
 */
function applySort(data, sortCol, sortDir) {
  if (!sortCol) return data;
  return [...data].sort((a, b) => {
    const av = a[sortCol];
    const bv = b[sortCol];
    // Boolean columns (accountStatus)
    if (typeof av === 'boolean') {
      return sortDir === 'asc'
        ? av === bv ? 0 : av ? 1 : -1
        : av === bv ? 0 : av ? -1 : 1;
    }
    return sortDir === 'asc'
      ? String(av).localeCompare(String(bv))
      : String(bv).localeCompare(String(av));
  });
}

/**
 * Main accounts table with pagination, sorting, filtering and Excel export.
 */
function AccountTable({ onEdit }) {
  const dispatch = useDispatch();
  const { data, filter, sortCol, sortDir } = useSelector((s) => s.accounts);

  const [page, setPage]           = useState(1);
  const [gotoInput, setGotoInput] = useState('');
  const [openMenu, setOpenMenu]   = useState(null);

  // Derived data — filter then sort
  const filtered = applyFilter(data, filter);
  const sorted   = applySort(filtered, sortCol, sortDir);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage   = Math.min(page, totalPages);
  const rows       = sorted.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  // Reset to page 1 whenever filter or sort changes
  useEffect(() => { setPage(1); }, [filter, sortCol, sortDir]);

  // Close action menu when clicking outside
  useEffect(() => {
    const handler = () => setOpenMenu(null);
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const handleSort = useCallback((col) => dispatch(setSort(col)), [dispatch]);

  /** Export the currently filtered/sorted data to an .xlsx file */
  const handleExport = () => {
    const exportData = sorted.map((r) => ({
      'Account Name':   r.accountName,
      'Email':          r.email,
      'Phone No.':      r.phone,
      'Website':        r.website,
      'Industry':       r.industry,
      'Account Status': r.accountStatus ? 'Active' : 'Inactive',
      'Remark':         r.remark,
    }));
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Accounts');
    XLSX.writeFile(wb, filter ? 'accounts_filtered.xlsx' : 'accounts.xlsx');
  };

  /** Visible page number buttons (at most 5 around current page) */
  const pageNumbers = [];
  for (
    let i = Math.max(1, safePage - 2);
    i <= Math.min(totalPages, safePage + 2);
    i++
  ) pageNumbers.push(i);

  const sortIcon = (col) => {
    if (sortCol !== col) return <span className="sort-icon">⇅</span>;
    return (
      <span className="sort-icon sort-icon--active">
        {sortDir === 'asc' ? '▲' : '▼'}
      </span>
    );
  };

  return (
    <div className="account-table-wrapper">
      {/* Toolbar */}
      <div className="toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search here…"
          value={filter}
          onChange={(e) => dispatch(setFilter(e.target.value))}
          aria-label="Global search"
        />
        <button className="btn btn--export" onClick={handleExport}>
          {filter ? 'Export Filtered' : 'Export All'} ↓ Excel
        </button>
      </div>

      {/* Scrollable table */}
      <div className="table-scroll">
        <table className="accounts-table">
          <thead>
            <tr>
              <th>#</th>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  aria-sort={
                    sortCol === col.key
                      ? sortDir === 'asc' ? 'ascending' : 'descending'
                      : 'none'
                  }
                >
                  {col.label}
                  {sortIcon(col.key)}
                </th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length + 2} className="empty-state">
                  No records found.
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr key={row.id}>
                  <td>{(safePage - 1) * PER_PAGE + idx + 1}</td>
                  <td>{row.accountName}</td>
                  <td>
                    <a href={`mailto:${row.email}`} className="link">
                      {row.email}
                    </a>
                  </td>
                  <td>{row.phone}</td>
                  <td>
                    <a
                      href={row.website}
                      target="_blank"
                      rel="noreferrer"
                      className="link link--small"
                    >
                      {row.website}
                    </a>
                  </td>
                  <td>{row.industry}</td>
                  <td>
                    <span
                      className={`badge ${
                        row.accountStatus ? 'badge--active' : 'badge--inactive'
                      }`}
                    >
                      {row.accountStatus ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{row.remark}</td>
                  <td className="actions-cell">
                    <button
                      className="btn btn--dots"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenu(openMenu === row.id ? null : row.id);
                      }}
                      aria-label="Row actions"
                    >
                      •••
                    </button>
                    {openMenu === row.id && (
                      <div className="actions-menu">
                        <button
                          onClick={() => { onEdit(row); setOpenMenu(null); }}
                        >
                          Edit
                        </button>
                        <button
                          className="actions-menu__delete"
                          onClick={() => {
                            dispatch(deleteAccount(row.id));
                            setOpenMenu(null);
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <span className="pagination__info">
          {sorted.length} record{sorted.length !== 1 ? 's' : ''} &nbsp;|&nbsp; Page {safePage} of {totalPages}
        </span>

        <div className="pagination__controls">
          <button
            className="page-btn"
            disabled={safePage === 1}
            onClick={() => setPage(1)}
            aria-label="First page"
          >
            «
          </button>
          <button
            className="page-btn"
            disabled={safePage === 1}
            onClick={() => setPage((p) => p - 1)}
            aria-label="Previous page"
          >
            ‹
          </button>

          {pageNumbers.map((n) => (
            <button
              key={n}
              className={`page-btn ${n === safePage ? 'page-btn--active' : ''}`}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}

          <button
            className="page-btn"
            disabled={safePage === totalPages}
            onClick={() => setPage((p) => p + 1)}
            aria-label="Next page"
          >
            ›
          </button>
          <button
            className="page-btn"
            disabled={safePage === totalPages}
            onClick={() => setPage(totalPages)}
            aria-label="Last page"
          >
            »
          </button>
        </div>

        <div className="pagination__goto">
          <label htmlFor="goto-input">Go to page:</label>
          <input
            id="goto-input"
            type="number"
            min={1}
            max={totalPages}
            value={gotoInput}
            onChange={(e) => setGotoInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const n = parseInt(gotoInput, 10);
                if (n >= 1 && n <= totalPages) { setPage(n); setGotoInput(''); }
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default AccountTable;
