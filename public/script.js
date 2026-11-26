const movieList = document.getElementById("movie-list");
const movieSelect = document.getElementById("movie-select");
const timeSelect = document.getElementById("time-select");
const seatMap = document.getElementById("seat-map");
const confirmation = document.getElementById("confirmation");
let movies = [], timings = [], selectedSeats = [], bookedSeats = [], activeMovie;

async function init() {
  try {
    const response = await fetch("/api/movies");
    const data = await response.json();
    movies = data.movies; timings = data.timings;
    renderMovies(); fillSelectors();
    activeMovie = movies[0];
    updateSummary(); await loadSeats();
  } catch {
    movieList.innerHTML = "<p>Unable to load movies. Please start the Node.js server.</p>";
  }
}
function renderMovies() {
  movieList.innerHTML = movies.map(movie => `
    <article class="movie-card">
      <div class="poster ${movie.color}">${movie.poster}</div>
      <div class="movie-info"><h3>${movie.title}</h3><p>${movie.genre} · ${movie.duration} · ${movie.rating}</p>
        <div class="movie-bottom"><span class="price">₹${movie.price}</span><button class="choose-btn" data-movie="${movie.id}">Book now</button></div>
      </div>
    </article>`).join("");
  movieList.querySelectorAll("[data-movie]").forEach(btn => btn.addEventListener("click", () => {
    movieSelect.value = btn.dataset.movie; changeMovie(); document.getElementById("booking").scrollIntoView({behavior:"smooth"});
  }));
}
function fillSelectors() {
  movieSelect.innerHTML = movies.map(m => `<option value="${m.id}">${m.title}</option>`).join("");
  timeSelect.innerHTML = timings.map(t => `<option value="${t}">${t}</option>`).join("");
  movieSelect.addEventListener("change", changeMovie);
  timeSelect.addEventListener("change", async () => { selectedSeats = []; updateSummary(); await loadSeats(); });
}
function changeMovie() {
  activeMovie = movies.find(m => m.id === Number(movieSelect.value));
  selectedSeats = []; confirmation.classList.add("hidden");
  updateSummary(); loadSeats();
}
async function loadSeats() {
  if (!activeMovie) return;
  const response = await fetch(`/api/booked-seats?movieId=${activeMovie.id}&showTime=${encodeURIComponent(timeSelect.value)}`);
  const data = await response.json(); bookedSeats = data.bookedSeats;
  renderSeats();
}
function renderSeats() {
  const allSeats = [];
  for (let row of ["A","B","C","D","E"]) for (let number=1;number<=8;number++) allSeats.push(row+number);
  seatMap.innerHTML = allSeats.map(seat => {
    const booked = bookedSeats.includes(seat), selected = selectedSeats.includes(seat);
    return `<button type="button" class="seat ${booked?"booked":selected?"selected":""}" ${booked?"disabled":""} aria-label="Seat ${seat}" aria-pressed="${selected}">${seat}</button>`;
  }).join("");
  seatMap.querySelectorAll(".seat:not(.booked)").forEach(button => button.addEventListener("click", () => {
    const seat = button.textContent;
    selectedSeats = selectedSeats.includes(seat) ? selectedSeats.filter(s=>s!==seat) : [...selectedSeats,seat];
    updateSummary(); renderSeats();
  }));
}
function updateSummary() {
  document.getElementById("summary-movie").textContent = activeMovie ? activeMovie.title : "Select a movie";
  document.getElementById("summary-time").textContent = timeSelect.value || "—";
  document.getElementById("summary-seats").textContent = selectedSeats.length ? selectedSeats.join(", ") : "None";
  document.getElementById("summary-price").textContent = activeMovie ? `₹${activeMovie.price}` : "₹0";
  document.getElementById("total-price").textContent = `₹${activeMovie ? activeMovie.price*selectedSeats.length : 0}`;
}
document.getElementById("booking-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (!selectedSeats.length) { alert("Please select at least one seat."); return; }
  const body = {
    name: document.getElementById("customer-name").value.trim(),
    phone: document.getElementById("customer-phone").value.trim(),
    movieId: activeMovie.id, showTime: timeSelect.value, seats: selectedSeats
  };
  const button = event.target.querySelector("button");
  button.disabled = true; button.textContent = "Confirming...";
  try {
    const response = await fetch("/api/bookings", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Booking failed.");
    const b = data.booking;
    confirmation.innerHTML = `<strong>🎉 Booking Confirmed!</strong><br>Booking ID: <strong>${b.bookingId}</strong><br>Movie: ${b.movieTitle}<br>Show: ${b.showTime}<br>Seats: ${b.seats.join(", ")}<br>Total paid: <strong>₹${b.total}</strong>`;
    confirmation.classList.remove("hidden"); selectedSeats = []; updateSummary(); await loadSeats();
  } catch(error) { alert(error.message); await loadSeats(); }
  finally { button.disabled = false; button.innerHTML = 'Confirm Booking <span>→</span>'; }
});
init();
