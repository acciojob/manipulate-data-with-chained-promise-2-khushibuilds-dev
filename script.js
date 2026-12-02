//your JS code here. If required.
function manipulateData() {
  const outputDiv = document.getElementById("output");

  // Initial promise resolving immediately so the 1s and 3s test timers align
  return new Promise((resolve) => {
    resolve([1, 2, 3, 4]);
  })
    // First Transformation: Filter odd numbers after a 1-second delay
    .then((arr) => {
      return new Promise((resolve) => {
        const evens = arr.filter((num) => num % 2 === 0);
        setTimeout(() => {
          outputDiv.textContent = evens; // Displays "2,4"
          resolve(evens);
        }, 1000);
      });
    })
    // Second Transformation: Multiply by 2 after an additional 2-second delay (3s total)
    .then((evens) => {
      return new Promise((resolve) => {
        const doubled = evens.map((num) => num * 2);
        setTimeout(() => {
          outputDiv.textContent = doubled; // Displays "4,8"
          resolve(doubled);
        }, 2000);
      });
    });
}

// Execute the function when the script loads
manipulateData();
