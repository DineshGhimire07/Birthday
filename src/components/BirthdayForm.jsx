import React, { useState, useEffect } from 'react';

export default function BirthdayForm({ onSave, editingBirthday, setEditingBirthday }) {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');

  // When editingBirthday changes, populate the form
  useEffect(() => {
    if (editingBirthday) {
      setName(editingBirthday.name);
      setDob(editingBirthday.dob);
    } else {
      setName('');
      setDob('');
    }
  }, [editingBirthday]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !dob) return;
    onSave({ name, dob, id: editingBirthday ? editingBirthday.id : null });
    setEditingBirthday(null); // Reset after save
  };

  return (
    <section className="form-section">
      <h2 className="mb-3 h4">{editingBirthday ? 'Edit Birthday' : 'Add a Birthday'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div>
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="dob" className="form-label">Date of Birth</label>
            <input
              type="date"
              className="form-control"
              id="dob"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>
          <div>
            <button type="submit" className="btn-submit">
              {editingBirthday ? 'Save Changes' : 'Add Birthday'}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}