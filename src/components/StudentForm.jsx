import React, { useState, useEffect } from 'react';
import { createStudent, updateStudent } from '../api/studentApi';

const EMPTY = { firstName: '', lastName: '', email: '', department: '', age: '', phone: '' };
const DEPTS = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil', 'MBA'];

function StudentForm({ student, onSave, onCancel }) {
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    // Pre-fill form when editing an existing student, otherwise clear it
    useEffect(() => {
        setForm(student || EMPTY);
    }, [student]);

    const isEdit = Boolean(student?.id);

    // Client-side input validation match backend constraints
    const validate = () => {
        const e = {};
        if (!form.firstName.trim()) e.firstName = 'First name is required';
        if (!form.lastName.trim()) e.lastName = 'Last name is required';
        if (!form.email.includes('@')) e.email = 'Valid email required';
        if (!form.department) e.department = 'Department is required';
        if (!form.age || form.age < 18 || form.age > 60) e.age = 'Age must be 18-60';
        return e;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            return;
        }

        setSaving(true);
        try {
            if (isEdit) {
                await updateStudent(form.id, form);
            } else {
                await createStudent(form);
            }
            onSave(); // Go back to list and refresh data
        } catch (err) {
            alert(err.response?.data || 'Error saving student');
        } finally {
            setSaving(false);
        }
    };

    // Reusable custom input field component to save code duplication
    const Field = ({ name, label, type = 'text', ...rest }) => (
        <div className='mb-3'>
            <label className='form-label fw-semibold'>{label}</label>
            <input
                className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
                type={type}
                value={form[name] || ''}
                {...rest}
                onChange={e => {
                    setForm({ ...form, [name]: e.target.value });
                    setErrors({ ...errors, [name]: '' });
                }}
            />
            {errors[name] && <div className='invalid-feedback'>{errors[name]}</div>}
        </div>
    );

    return (
        <div className='card shadow-sm border-0'>
            <div className='card-header bg-primary text-white'>
                <h5 className='mb-0'>{isEdit ? 'Edit Student' : 'Add New Student'}</h5>
            </div>
            <div className='card-body'>
                <form onSubmit={handleSubmit}>
                    <div className='row'>
                        <div className='col-md-6'><Field name='firstName' label='First Name' /></div>
                        <div className='col-md-6'><Field name='lastName' label='Last Name' /></div>
                    </div>

                    <Field name='email' label='Email Address' type='email' />

                    <div className='mb-3'>
                        <label className='form-label fw-semibold'>Department</label>
                        <select
                            className={`form-select ${errors.department ? 'is-invalid' : ''}`}
                            value={form.department || ''}
                            onChange={e => setForm({ ...form, department: e.target.value })}
                        >
                            <option value=''>-- Select Department --</option>
                            {DEPTS.map(d => <option key={d}>{d}</option>)}
                        </select>
                        {errors.department && <div className='invalid-feedback'>{errors.department}</div>}
                    </div>

                    <div className='row'>
                        <div className='col-md-6'>
                            <Field name='age' label='Age' type='number' min='18' max='60' />
                        </div>
                        <div className='col-md-6'>
                            <Field name='phone' label='Phone (Optional)' />
                        </div>
                    </div>

                    <div className='d-flex gap-2 justify-content-end'>
                        <button type='button' className='btn btn-secondary' onClick={onCancel}>Cancel</button>
                        <button type='submit' className='btn btn-primary' disabled={saving}>
                            {saving ? 'Saving...' : (isEdit ? 'Update Student' : 'Add Student')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default StudentForm;