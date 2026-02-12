'use client';

import { useState } from 'react';
import Box from './Box';
import styles from './Grid.module.css';

const GRID_SIZE = 3;
const TOTAL_BOXES = GRID_SIZE * GRID_SIZE;

export default function Grid() {
    const [grid, setGrid] = useState(Array(TOTAL_BOXES).fill(0));

    const isLocked = (val) => val >= 15;

    const handleBoxClick = (index) => {
        // If box is locked, do nothing (though Box component also disables onClick)
        if (isLocked(grid[index])) return;

        // Create a copy of grid to modify
        const newGrid = [...grid];

        // Recursive function to process updates and ripples
        const processUpdate = (idx, updateFn) => {
            // Bounds check
            if (idx < 0 || idx >= TOTAL_BOXES) return;

            // Check if target box is already locked
            // "neighbors cannot change its value"
            if (isLocked(newGrid[idx])) return;

            // Apply update
            const oldVal = newGrid[idx];
            const newVal = updateFn(oldVal);
            newGrid[idx] = newVal;

            // Check Ripple Rules on NEW value

            // Rule A: If new number is divisible by 3 -> Decrement (-1) box immediately to its RIGHT
            // Constraint: If last column, do nothing
            if (newVal % 3 === 0) {
                const col = idx % GRID_SIZE;
                if (col < GRID_SIZE - 1) { // Not last column
                    processUpdate(idx + 1, (v) => v - 1);
                }
            }

            // Rule B: If new number is divisible by 5 -> Increment (+2) box immediately BELOW it
            // Constraint: If bottom row, do nothing
            if (newVal % 5 === 0) {
                const row = Math.floor(idx / GRID_SIZE);
                if (row < GRID_SIZE - 1) { // Not bottom row
                    processUpdate(idx + GRID_SIZE, (v) => v + 2);
                }
            }
        };

        // Initial click acts as an update (+1)
        processUpdate(index, (v) => v + 1);

        setGrid(newGrid);
    };

    return (
        <div className={styles.grid}>
            {grid.map((value, idx) => {
                const locked = isLocked(value); // Check if THIS box is locked
                return (
                    <Box
                        key={idx}
                        value={value}
                        isLocked={locked}
                        onClick={() => handleBoxClick(idx)}
                    />
                );
            })}
        </div>
    );
}
