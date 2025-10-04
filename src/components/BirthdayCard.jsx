import React from 'react';
import { motion } from 'framer-motion';

export default function BirthdayCard({ birthday, onEdit, onDelete }) {
  const isToday = birthday.countdown === 0;

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
  };

  return (
    <motion.div
      className={`birthday-card ${isToday ? 'birthday-today' : ''}`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.2 } }}
    >
      {/* --- THIS IS THE PART THAT WAS MISSING --- */}
      <motion.div 
        className="card-actions"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }} // Buttons appear when you hover over the card
      >
        <button className="btn-icon" onClick={() => onEdit(birthday)} title="Edit">
          <i className="fas fa-pencil"></i>
        </button>
        <button className="btn-icon" onClick={() => onDelete(birthday.id)} title="Delete">
          <i className="fas fa-trash"></i>
        </button>
      </motion.div>
      {/* --- END OF MISSING PART --- */}

      <div className="card-name">{birthday.name}</div>
      <div className="card-date">{new Date(birthday.dob + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</div>
      <div className="countdown-display">
        {isToday ? (
          <div className="days">Happy Birthday! 🥳</div>
        ) : (
          <>
            <div className="days">{birthday.countdown}</div>
            <div className="label">{birthday.countdown === 1 ? 'Day Left' : 'Days Left'}</div>
          </>
        )}
      </div>
    </motion.div>
  );
}