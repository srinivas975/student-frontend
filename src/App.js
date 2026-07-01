import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';

function App() {
  // 'list' displays the table; 'form' displays the add/edit layout
  const [view, setView] = useState('list');
  const [editStudent, setEdit] = useState(null);
  const [refreshKey, setRefresh] = useState(0);

  const openAdd = () => {
    setEdit(null);
    setView('form');
  };

  const openEdit = (s) => {
    setEdit(s);
    setView('form');
  };

  const handleSave = () => {
    setRefresh(k => k + 1); // Increments key to trigger a table reload
    setView('list');
  };

  const handleCancel = () => {
    setView('list');
  };

  return (
      <div className='bg-light min-vh-100'>
        {/* Navigation Bar Header */}
        <nav className='navbar navbar-dark bg-primary shadow mb-4'>
          <div className='container'>
            <span className='navbar-brand fw-bold fs-4'>Student Management System</span>
            <small className='text-white-50'>Main Flow Services and Technologies Pvt. Ltd.</small>
          </div>
        </nav>

        {/* Main Container Layer */}
        <div className='container pb-5'>
          {view === 'list' ? (
              <StudentList onEdit={openEdit} onAdd={openAdd} refresh={refreshKey} />
          ) : (
              <StudentForm student={editStudent} onSave={handleSave} onCancel={handleCancel} />
          )}
        </div>
      </div>
  );
}

export default App;


