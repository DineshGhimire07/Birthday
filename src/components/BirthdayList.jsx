import React from 'react';
import { AnimatePresence } from 'framer-motion';
import BirthdayCard from './BirthdayCard';

export default function BirthdayList({ birthdays, onEdit, onDelete }) {
  if (birthdays.length === 0) {
    return (
      <div id="emptyState">
        <i className="fas fa-cake-candles"></i>
        <h4 className="fw-light">No birthdays yet. Add one above to get started!</h4>
      </div>
    );
  }

  return (
    <div className="birthday-grid">
      <AnimatePresence>
        {birthdays.map((birthday) => (
          <BirthdayCard key={birthday.id} birthday={birthday} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </AnimatePresence>
    </div>
  );
}