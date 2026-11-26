# Movie Ticket Booking System (CineBook)

**Student project | HTML, CSS, JavaScript, Node.js and Express**

## Project requirements covered

- Displays movie cards with genre, duration, rating and ticket price.
- Provides show timings for each selected movie.
- Lets users select seats from a seat layout.
- Shows already-booked seats as unavailable for the same movie and show.
- Calculates the ticket total automatically.
- Collects customer name and 10-digit phone number.
- Confirms a booking and generates a booking ID.
- Saves booking records on the Node.js server in `data/bookings.json`.
- Responsive layout for mobile and desktop.

## Technologies

- HTML – page structure
- CSS – design and responsive layout
- JavaScript – movie selection, seat selection, validation and price calculation
- Node.js + Express – API, booked-seat checking and booking confirmation

## Folder structure

```text
Movie-Ticket-Booking-System/
├── server.js
├── package.json
├── .gitignore
├── README.md
├── data/
│   └── bookings.json
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

## Run on a laptop

1. Install Node.js (LTS) from https://nodejs.org
2. Extract this ZIP file.
3. Open the extracted `Movie-Ticket-Booking-System` folder in VS Code.
4. Open Terminal in that folder.
5. Run:

   ```bash
   npm install
   npm start
   ```

6. In the browser, visit `http://localhost:3000`.

Stop the server with `Ctrl + C` in the terminal.

## Upload to GitHub

1. Sign in to https://github.com
2. Create a repository named `movie-ticket-booking-system`.
3. Open the repository and select **Add file → Upload files**.
4. Upload the contents of the extracted project folder (including `public` and `data` folders). Do not upload only the ZIP.
5. Add a commit message such as `Submit Movie Ticket Booking System`.
6. Click **Commit changes**.
7. Copy the repository URL and paste it into the Excel sheet shared by your teacher.

## Important note about online hosting

GitHub stores and displays the project source code. The Node.js server is not executed by GitHub Pages. To make the full booking system accessible online, deploy the Node.js app to a Node-compatible hosting service and connect it to this GitHub repository. Hosting providers' free plans can change.

## Customizing movie information

Open `server.js`. The `movies` array contains movie names, descriptions, emoji posters and prices. The `timings` array contains the available show times. Edit these values for your project demonstration.

## Project limitation

This is a student demonstration project using a JSON file for booking storage. For real commercial ticketing, use a database, secure authentication, payment integration and production-grade concurrency/security controls.
