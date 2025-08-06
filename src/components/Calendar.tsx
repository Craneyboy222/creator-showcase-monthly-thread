import React from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import PropTypes from 'prop-types';
import 'react-calendar/dist/Calendar.css';

interface CalendarProps {
  onChange: (date: Date) => void;
  value: Date;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ onChange, value, className }) => {
  return (
    <div className={`calendar-container ${className}`} aria-label="calendar">
      <ReactCalendar onChange={onChange} value={value} />
    </div>
  );
};

Calendar.propTypes = {
  onChange: PropTypes.func.isRequired,
  value: PropTypes.instanceOf(Date).isRequired,
  className: PropTypes.string,
};

export default Calendar;