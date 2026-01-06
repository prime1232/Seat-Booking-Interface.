let totalCount = 0;

    function generateSeats() {
      const matrix = document.getElementById("matrixInput").value.trim();
      const totalBlocked = parseInt(document.getElementById("blockedInput").value);
      const seatContainer = document.getElementById("seatContainer");
      const showCount = document.getElementById("count");

      seatContainer.innerHTML = ""; 
      totalCount = 0;
      showCount.textContent = "Total Booked Seats: 0";

    //validation 
      if (!matrix.includes("*")) {
        Swal.fire({
          icon: 'error',
          title: 'Invalid Input',
          text: 'Matrix must be in format rows*columns (e.g., 5*3)',
          confirmButtonText: "OK",
        });
        return;
      }

      const [rows, cols] = matrix.split("*").map(Number);
      if (isNaN(rows) || isNaN(cols) || rows <= 0 || cols <= 0) {
        Swal.fire({
          icon: 'error',
          title: 'Invalid Matrix',
          text: 'Please enter valid positive numbers for rows and columns.',
        });
        return;
      }

      const totalSeats = rows * cols;
      if (isNaN(totalBlocked) || totalBlocked < 0 || totalBlocked > totalSeats) {
        Swal.fire({
          icon: 'error',
          title: 'Invalid Blocked Seats',
          text: 'Blocked seats must be a number and not exceed total seats.',
        });
        return;
      }

      

      seatContainer.style.gridTemplateColumns = `repeat(${cols}, auto)`;

      

      let blockedSet = new Set();
      while (blockedSet.size < totalBlocked) {//
        blockedSet.add(Math.floor(Math.random() * totalSeats));
      }

      
      for (let i = 0; i < totalSeats; i++) {
        const seat = document.createElement("div");
        seat.classList.add("seat");

        if (blockedSet.has(i)) {
          seat.classList.add("blocked");
        } else {
          seat.classList.add("available");
          seat.addEventListener("click", function () {
            if (seat.classList.contains("available")) {
              seat.classList.remove("available");
              seat.classList.add("booked");
              totalCount++;
            } else if (seat.classList.contains("booked")) {
              seat.classList.remove("booked");
              seat.classList.add("available");
              totalCount--;
            }
            showCount.textContent = "Total Booked Seats: " + totalCount;
          });
        }
        seatContainer.appendChild(seat);
      }
    }