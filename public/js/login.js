const roleSelect = document.getElementById("role");
const submitbtn = document.getElementById("submitbtn");

roleSelect.addEventListener("change", () => {
      if (roleSelect.value === "tutor"){
         submitbtn.textContent = "Search Students";
      } else {
          submitbtn.textContent = "Search Tutors";
     }
});