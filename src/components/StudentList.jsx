import React, { useEffect, useState } from 'react';
import { getAllStudents, deleteStudent, searchStudents } from '../api/studentApi';

function StudentList({ onEdit, onAdd, refresh }) {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [error, setError] = useState('');

    // Automatically refresh student data whenever the dashboard signals a change
    useEffect(() => {
        loadStudents();
    }, [refresh]);

    const loadStudents = async () => {
        try {
            setLoading(true);
            const res = await getAllStudents();
            setStudents(res.data);
        } catch (err) {
            setError('Failed to load students. Is the Spring Boot server running?');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        const q = e.target.value;
        setSearch(q);
        if (q.trim() === '') {
            loadStudents();
            return;
        }
        const res = await searchStudents(q);
        setStudents(res.data);
    };

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Delete ${name}? This cannot be undone.`)) return;
        try {
            await deleteStudent(id);
            loadStudents();
        } catch (err) {
            alert('Error deleting student.');
        }
    };

    if (loading) return (
        <div className='text-center p-5'>
            <div className='spinner-border text-primary'></div>
        </div>
    );

    if (error) return <div className='alert alert-danger'>{error}</div>;

    return (
        <div>
            <div className='d-flex justify-content-between align-items-center mb-3'>
                <h2>Students <span className='badge bg-primary'>{students.length}</span></h2>
                <button className='btn btn-success' onClick={onAdd}>+ Add Student</button>
            </div>

            <input
                className='form-control mb-3'
                placeholder='Search by name...'
                value={search}
                onChange={handleSearch}
            />

            {students.length === 0 ? (
                <p className='text-muted text-center'>No students found.</p>
            ) : (
                <div className='table-responsive'>
                    <table className='table table-hover table-striped'>
                        <thead className='table-dark'>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Age</th>
                            <th>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {students.map((s, idx) => (
                            <tr key={s.id}>
                                <td>{idx + 1}</td>
                                <td>{s.firstName} {s.lastName}</td>
                                <td>{s.email}</td>
                                <td><span className='badge bg-info text-dark'>{s.department}</span></td>
                                <td>{s.age}</td>
                                <td>
                                    <button className='btn btn-sm btn-warning me-2' onClick={() => onEdit(s)}>Edit</button>
                                    <button className='btn btn-sm btn-danger' onClick={() => handleDelete(s.id, s.firstName)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default StudentList;