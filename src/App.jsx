import React, { useState, useEffect } from 'react';
import { TypeAnimation } from 'react-type-animation'; // Import the animation component
import BirthdayList from './components/BirthdayList';
import BirthdayForm from './components/BirthdayForm';

// Helper function to check for leap years
const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

// Helper function to calculate countdown
const calculateCountdown = (dobString) => {
  if (!dobString) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dob = new Date(dobString);
  let nextBirthday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
  if (dob.getMonth() === 1 && dob.getDate() === 29 && !isLeapYear(today.getFullYear())) {
    nextBirthday.setDate(28);
  }
  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
    if (dob.getMonth() === 1 && dob.getDate() === 29 && !isLeapYear(nextBirthday.getFullYear())) {
      nextBirthday.setDate(28);
    }
  }
  const diffTime = nextBirthday - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

function App() {
  const [birthdays, setBirthdays] = useState(() => JSON.parse(localStorage.getItem('birthdays')) || []);
  const [editingBirthday, setEditingBirthday] = useState(null);

  // Effect to save birthdays to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('birthdays', JSON.stringify(birthdays));
  }, [birthdays]);

  const handleSaveBirthday = (birthdayData) => {
    if (birthdayData.id) {
      // Editing existing birthday
      setBirthdays(birthdays.map(b => b.id === birthdayData.id ? { ...b, ...birthdayData } : b));
    } else {
      // Adding new birthday
      setBirthdays([...birthdays, { ...birthdayData, id: Date.now().toString() }]);
    }
  };

  const handleDeleteBirthday = (id) => {
    if (confirm('Are you sure you want to delete this birthday?')) {
      setBirthdays(birthdays.filter(b => b.id !== id));
    }
  };

  // Prepare birthdays with countdowns and sort them
  const processedBirthdays = birthdays
    .map(b => ({ ...b, countdown: calculateCountdown(b.dob) }))
    .sort((a, b) => a.countdown - b.countdown);

  return (
    <div className="container">
      <header className="header">
        {/* THIS IS THE NEW ANIMATED HEADER */}
        <TypeAnimation
          sequence={[
            'Remember every Birthday!',
            1000, // wait 1s
            'Never miss a special day!',
            1000,
            'जन्मदिन याद रखें!', // Hindi for "Remember birthdays"
            1000,
            'Celebrate every moment!',
            1000,
          ]}
          wrapper="h1"
          speed={50}
          repeat={Infinity}
        />
        <p className="lead text-muted">Your personal countdown to special moments.</p>
      </header>

      <BirthdayForm 
        onSave={handleSaveBirthday} 
        editingBirthday={editingBirthday}
        setEditingBirthday={setEditingBirthday}
      />
      
      <hr style={{ margin: '3rem 0' }} />

      <BirthdayList 
        birthdays={processedBirthdays} 
        onEdit={setEditingBirthday} 
        onDelete={handleDeleteBirthday} 
      />
    </div>
  );
}

export default App;