//Function that creates random numbers from 1 - 100
// 1. Define the function
function generateRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}


module.exports = generateRandomNumber;
