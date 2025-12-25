// src/lib/calculator.js

/**
 * Calculates the new average cost after averaging down.
 * @param {number} originalAmount - Original quantity of units.
 * @param {number} originalPrice - Original price per unit.
 * @param {number} newAmount - New quantity of units.
 * @param {number} newPrice - New price per unit.
 * @returns {Object} - Object containing newAverage, totalUnits, and totalCost.
 */
export function calculateAverageDown(originalAmount, originalPrice, newAmount, newPrice) {
  if (
    typeof originalAmount !== 'number' || originalAmount <= 0 ||
    typeof originalPrice !== 'number' || originalPrice <= 0 ||
    typeof newAmount !== 'number' || newAmount <= 0 ||
    typeof newPrice !== 'number' || newPrice <= 0
  ) {
    throw new Error('All inputs must be positive numbers.');
  }

  const totalCost = (originalAmount * originalPrice) + (newAmount * newPrice);
  const totalUnits = originalAmount + newAmount;
  const newAverage = totalCost / totalUnits;

  return {
    newAverage: newAverage.toFixed(2), // Round to 2 decimal places for currency-like display
    totalUnits: totalUnits.toFixed(4), // Round to 4 decimals for crypto units
    totalCost: totalCost.toFixed(2)
  };
}