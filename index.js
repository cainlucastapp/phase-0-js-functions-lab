// Function Calculate Tax
function calculateTax(amount) {
  return amount * 0.10;
}

// Function Convert To Upper Case
function convertToUpperCase(text) {
  return text.toUpperCase();
}

// Function Find Maximum
function findMaximum(num1, num2) {
  if (num1 > num2) {
    return num1;
  } else {
    return num2;
  }
}

// Function Is Palindrome
function isPalindrome(word) {
  return word === word.split('').reverse().join('');
}

// Function Calculate Discounted Price
function calculateDiscountedPrice(originalPrice, discountPercentage) {
  return originalPrice - (originalPrice * discountPercentage / 100);
}

// Logs
// Tax
console.log(calculateTax(200));
// Upcase
console.log(convertToUpperCase("hello world"));
// Find Max
console.log(findMaximum(10, 25));
// Palindrome True
console.log(isPalindrome("racecar"));
// Palindrome False
console.log(isPalindrome("hello"));
// Discount
console.log(calculateDiscountedPrice(100, 20));

// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };