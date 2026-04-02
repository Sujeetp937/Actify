import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import AccountTable from '../components/AccountTable';
import AccountForm from '../components/AccountForm';
import Modal from '../components/Modal';
import { addAccount, editAccount } from '../store/accountsSlice';
import '../styles/AccountsPage.css';

/**
 * Accounts page — composes the toolbar, table, and add/edit modals.
 * Dispatches Redux actions for creating and editing account records.
 */
function AccountsPage() {
  const dispatch = useDispatch();

  // Modal state
  const [showAdd, setShowAdd]   = useState(false);
  const [editRow, setEditRow]   = useState(null); // null = closed, object = row being edited

  const handleAdd = (data) => {
    dispatch(addAccount(data));
    setShowAdd(false);
  };

  const handleEdit = (data) => {
    dispatch(editAccount({ ...data, id: editRow.id }));
    setEditRow(null);
  };

  return (
    <div className="accounts-page">
      {/* Page header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Account Lists</h1>
          <p className="page-subtitle">Here's a list of your accounts.</p>
        </div>
        <button
          className="btn btn--primary"
          onClick={() => setShowAdd(true)}
        >
          + Create
        </button>
      </div>

      {/* Table card */}
      <div className="card">
        <AccountTable onEdit={(row) => setEditRow(row)} />
      </div>

      {/* Add account modal */}
      <Modal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        title="Add New Account"
      >
        <AccountForm
          onSubmit={handleAdd}
          onCancel={() => setShowAdd(false)}
          submitLabel="Add Account"
        />
      </Modal>

      {/* Edit account modal */}
      <Modal
        isOpen={!!editRow}
        onClose={() => setEditRow(null)}
        title="Edit Account"
      >
        <AccountForm
          defaultValues={
            editRow
              ? { ...editRow, accountStatus: String(editRow.accountStatus) }
              : {}
          }
          onSubmit={handleEdit}
          onCancel={() => setEditRow(null)}
          submitLabel="Save Changes"
        />
      </Modal>
    </div>
  );
}

export default AccountsPage;
