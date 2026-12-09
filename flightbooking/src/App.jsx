import "./App.css";

function FlightCard({ flight }) {
  return (
    <article className="flight-card">
      <div className="flight-card-heading">
        <div>
          <p className="flight-label">Demo flight</p>
          <h2>{flight.airline}</h2>
        </div>
        <p className="flight-number">Flight {flight.number}</p>
      </div>

      <div className="flight-route">
        <div className="flight-stop">
          <h3>{flight.from}</h3>
          <p>{flight.departure}</p>
        </div>
        <div className="flight-duration" aria-label={`Duration ${flight.duration}`}>
          <span aria-hidden="true">→</span>
          <p>{flight.duration}</p>
        </div>
        <div className="flight-stop flight-stop-arrival">
          <h3>{flight.to}</h3>
          <p>{flight.arrival}</p>
        </div>
      </div>

      <p className="flight-price">
        <span>Price per person</span>
        <strong>₹{flight.price.toLocaleString("en-IN")}</strong>
      </p>
    </article>
  );
}

function App() {
  const flights = [
    {
      airline: "Sample Airways",
      number: "SA101",
      from: "Delhi (DEL)",
      departure: "9:00 AM",
      duration: "2h 15m",
      to: "Mumbai (BOM)",
      arrival: "11:15 AM",
      price: 5499,
    },
    {
      airline: "IndiGo",
      number: "6E204",
      from: "Pune (PNQ)",
      departure: "7:30 AM",
      duration: "1h 35m",
      to: "Bengaluru (BLR)",
      arrival: "9:05 AM",
      price: 4899,
    },
    {
      airline: "Air India",
      number: "AI806",
      from: "Hyderabad (HYD)",
      departure: "10:15 AM",
      duration: "1h 20m",
      to: "Chennai (MAA)",
      arrival: "11:35 AM",
      price: 4250,
    },
    {
      airline: "Akasa Air",
      number: "QP1325",
      from: "Kolkata (CCU)",
      departure: "12:45 PM",
      duration: "2h 25m",
      to: "Delhi (DEL)",
      arrival: "3:10 PM",
      price: 6199,
    },
    {
      airline: "Air India Express",
      number: "IX2720",
      from: "Mumbai (BOM)",
      departure: "3:20 PM",
      duration: "1h 10m",
      to: "Goa (GOI)",
      arrival: "4:30 PM",
      price: 3899,
    },
    {
      airline: "SpiceJet",
      number: "SG8124",
      from: "Bengaluru (BLR)",
      departure: "6:00 PM",
      duration: "1h 15m",
      to: "Kochi (COK)",
      arrival: "7:15 PM",
      price: 3599,
    },
    {
      airline: "IndiGo",
      number: "6E521",
      from: "Chennai (MAA)",
      departure: "8:00 AM",
      duration: "1h 15m",
      to: "Hyderabad (HYD)",
      arrival: "9:15 AM",
      price: 3999,
    },
    {
      airline: "Air India",
      number: "AI621",
      from: "Mumbai (BOM)",
      departure: "8:45 AM",
      duration: "1h 10m",
      to: "Ahmedabad (AMD)",
      arrival: "9:55 AM",
      price: 4499,
    },
    {
      airline: "Akasa Air",
      number: "QP1404",
      from: "Delhi (DEL)",
      departure: "9:30 AM",
      duration: "1h 5m",
      to: "Jaipur (JAI)",
      arrival: "10:35 AM",
      price: 3299,
    },
    {
      airline: "Air India Express",
      number: "IX1183",
      from: "Kochi (COK)",
      departure: "10:40 AM",
      duration: "1h 10m",
      to: "Bengaluru (BLR)",
      arrival: "11:50 AM",
      price: 3799,
    },
    {
      airline: "SpiceJet",
      number: "SG3021",
      from: "Kolkata (CCU)",
      departure: "11:20 AM",
      duration: "1h 15m",
      to: "Guwahati (GAU)",
      arrival: "12:35 PM",
      price: 4199,
    },
    {
      airline: "IndiGo",
      number: "6E738",
      from: "Lucknow (LKO)",
      departure: "12:30 PM",
      duration: "1h 5m",
      to: "Delhi (DEL)",
      arrival: "1:35 PM",
      price: 3599,
    },
    {
      airline: "Air India",
      number: "AI412",
      from: "Delhi (DEL)",
      departure: "1:45 PM",
      duration: "1h 30m",
      to: "Srinagar (SXR)",
      arrival: "3:15 PM",
      price: 5699,
    },
    {
      airline: "Akasa Air",
      number: "QP1602",
      from: "Ahmedabad (AMD)",
      departure: "2:30 PM",
      duration: "1h 15m",
      to: "Mumbai (BOM)",
      arrival: "3:45 PM",
      price: 3999,
    },
    {
      airline: "IndiGo",
      number: "6E901",
      from: "Bengaluru (BLR)",
      departure: "4:10 PM",
      duration: "1h 5m",
      to: "Chennai (MAA)",
      arrival: "5:15 PM",
      price: 3899,
    },
    {
      airline: "Air India Express",
      number: "IX2345",
      from: "Goa (GOI)",
      departure: "7:00 PM",
      duration: "1h 20m",
      to: "Hyderabad (HYD)",
      arrival: "8:20 PM",
      price: 4699,
    },
  ];

  return (
    <main className="app-shell">
      <header className="page-heading">
        <h1>Royal Flights</h1>
        <p>Sample listing — replace this demo flight with live flight data.</p>
      </header>

      <section className="flight-list" aria-label="Available flights">
        {flights.map((flight) => (
          <FlightCard key={flight.number} flight={flight} />
        ))}
      </section>
    </main>
  );
}

export default App;
