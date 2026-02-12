import styles from './Box.module.css';

export default function Box({ value, onClick, isLocked }) {
  const isEven = value % 2 === 0;
  
  // Combine classes
  const classes = [
    styles.box,
    isEven ? styles.even : styles.odd,
    isLocked ? styles.locked : ''
  ].join(' ');

  return (
    <div 
      className={classes} 
      onClick={isLocked ? undefined : onClick}
    >
      {value}
    </div>
  );
}
