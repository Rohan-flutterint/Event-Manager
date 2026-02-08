import { useMemo, useState } from "react";

const steps = [
  "Login",
  "Preferences",
  "Venue",
  "Bridal Wear",
  "Catering",
  "Decorators",
  "Special Events",
  "Cart",
  "Checkout"
];

const venues = [
  {
    id: "venue-1",
    name: "Azure Grand Ballroom",
    city: "New York",
    capacity: 350,
    price: 9800,
    rating: 4.8,
    availability: ["2024-10-21", "2024-10-25", "2024-11-02"]
  },
  {
    id: "venue-2",
    name: "Gardenia Estate",
    city: "Chicago",
    capacity: 220,
    price: 7200,
    rating: 4.6,
    availability: ["2024-10-19", "2024-10-30", "2024-11-10"]
  },
  {
    id: "venue-3",
    name: "Coastal Pavilion",
    city: "Miami",
    capacity: 400,
    price: 11200,
    rating: 4.9,
    availability: ["2024-10-22", "2024-10-29", "2024-11-05"]
  }
];

const services = {
  bridalWear: [
    { id: "bridal-1", name: "Luxe Atelier Gowns", price: 1800, rating: 4.9 },
    { id: "bridal-2", name: "Silk & Satin Studio", price: 1500, rating: 4.7 }
  ],
  catering: [
    { id: "cater-1", name: "Harvest Table Catering", price: 45, rating: 4.8 },
    { id: "cater-2", name: "Global Feast Co.", price: 55, rating: 4.6 }
  ],
  decorators: [
    { id: "decor-1", name: "Bloom & Beam Decor", price: 3200, rating: 4.9 },
    { id: "decor-2", name: "Ambient Luxe Designs", price: 2800, rating: 4.7 }
  ],
  specialEvents: [
    { id: "special-1", name: "Sparkler Send-Off", price: 600, rating: 4.8 },
    { id: "special-2", name: "Live Jazz Quartet", price: 1200, rating: 4.9 }
  ]
};

const ratings = (value) => "★".repeat(Math.round(value)) + "☆".repeat(5 - Math.round(value));

const StepHeader = ({ title, description }) => (
  <div className="step-header">
    <h2>{title}</h2>
    <p>{description}</p>
  </div>
);

const StepActions = ({ onNext, onSkip, canGoNext = true, nextLabel = "Continue" }) => (
  <div className="step-actions">
    <button className="btn secondary" type="button" onClick={onSkip}>
      Skip
    </button>
    <button className="btn primary" type="button" onClick={onNext} disabled={!canGoNext}>
      {nextLabel}
    </button>
  </div>
);

const PanelCard = ({ title, items }) => (
  <div className="panel-card">
    <h4>{title}</h4>
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

export default function App() {
  const [stepIndex, setStepIndex] = useState(0);
  const [filters, setFilters] = useState({ city: "", capacity: "", price: "" });
  const [cart, setCart] = useState([]);

  const next = () => setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  const skip = () => setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  const filteredVenues = useMemo(() => {
    return venues.filter((venue) => {
      const cityMatch = filters.city ? venue.city.toLowerCase().includes(filters.city.toLowerCase()) : true;
      const capacityMatch = filters.capacity ? venue.capacity >= Number(filters.capacity) : true;
      const priceMatch = filters.price ? venue.price <= Number(filters.price) : true;
      return cityMatch && capacityMatch && priceMatch;
    });
  }, [filters]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Event Manager</h1>
          <p>Plan, book, and manage every detail with transparent pricing and real-time availability.</p>
        </div>
        <div className="header-meta">
          <span>Admin + Vendor Panels</span>
          <span>SecurePay Gateway</span>
        </div>
      </header>

      <section className="progress">
        {steps.map((step, index) => (
          <div key={step} className={`progress-step ${index === stepIndex ? "active" : ""}`}>
            <span>{index + 1}</span>
            <p>{step}</p>
          </div>
        ))}
      </section>

      <main className="content">
        {stepIndex === 0 && (
          <div className="step">
            <StepHeader
              title="Welcome back"
              description="Sign in or create an account to unlock personalized planning."
            />
            <div className="grid two">
              <div className="card">
                <h3>Login</h3>
                <label>
                  Email
                  <input type="email" placeholder="you@email.com" />
                </label>
                <label>
                  Password
                  <input type="password" placeholder="••••••••" />
                </label>
                <button className="btn ghost" type="button">
                  Sign in
                </button>
              </div>
              <div className="card">
                <h3>Create account</h3>
                <label>
                  Full name
                  <input type="text" placeholder="Alex Taylor" />
                </label>
                <label>
                  Email
                  <input type="email" placeholder="alex@email.com" />
                </label>
                <label>
                  Password
                  <input type="password" placeholder="Create a password" />
                </label>
                <button className="btn ghost" type="button">
                  Register
                </button>
              </div>
            </div>
            <StepActions onNext={next} onSkip={skip} nextLabel="Start planning" />
          </div>
        )}

        {stepIndex === 1 && (
          <div className="step">
            <StepHeader
              title="City & event preferences"
              description="Share location, event type, and budget so we can recommend the best vendors."
            />
            <div className="grid three">
              <label>
                City
                <input type="text" placeholder="e.g., New York" />
              </label>
              <label>
                Event type
                <input type="text" placeholder="Wedding, Gala, Corporate" />
              </label>
              <label>
                Guests
                <input type="number" placeholder="200" />
              </label>
              <label>
                Budget min
                <input type="number" placeholder="5000" />
              </label>
              <label>
                Budget max
                <input type="number" placeholder="25000" />
              </label>
            </div>
            <StepActions onNext={next} onSkip={skip} />
          </div>
        )}

        {stepIndex === 2 && (
          <div className="step">
            <StepHeader
              title="Venue booking"
              description="Filter venues by city, capacity, and budget. Check calendar availability before booking."
            />
            <div className="filters">
              <input
                type="text"
                placeholder="City"
                value={filters.city}
                onChange={(event) => setFilters({ ...filters, city: event.target.value })}
              />
              <input
                type="number"
                placeholder="Min capacity"
                value={filters.capacity}
                onChange={(event) => setFilters({ ...filters, capacity: event.target.value })}
              />
              <input
                type="number"
                placeholder="Max price"
                value={filters.price}
                onChange={(event) => setFilters({ ...filters, price: event.target.value })}
              />
            </div>
            <div className="grid two">
              {filteredVenues.map((venue) => (
                <div className="card" key={venue.id}>
                  <h3>{venue.name}</h3>
                  <p>{venue.city}</p>
                  <p>
                    Capacity: {venue.capacity} | ${venue.price} per day
                  </p>
                  <p>Rating: {ratings(venue.rating)}</p>
                  <div className="availability">
                    <strong>Calendar availability</strong>
                    <div className="chips">
                      {venue.availability.map((date) => (
                        <span key={date}>{date}</span>
                      ))}
                    </div>
                  </div>
                  <button
                    className="btn ghost"
                    type="button"
                    onClick={() => addToCart({ name: venue.name, price: venue.price })}
                  >
                    Add venue
                  </button>
                </div>
              ))}
            </div>
            <StepActions onNext={next} onSkip={skip} />
          </div>
        )}

        {stepIndex === 3 && (
          <div className="step">
            <StepHeader
              title="Bridal wear rental"
              description="Reserve premium bridal wear with flexible pickup windows."
            />
            <div className="grid two">
              {services.bridalWear.map((item) => (
                <div className="card" key={item.id}>
                  <h3>{item.name}</h3>
                  <p>Rental from ${item.price}</p>
                  <p>Rating: {ratings(item.rating)}</p>
                  <button className="btn ghost" type="button" onClick={() => addToCart(item)}>
                    Add to cart
                  </button>
                </div>
              ))}
            </div>
            <StepActions onNext={next} onSkip={skip} />
          </div>
        )}

        {stepIndex === 4 && (
          <div className="step">
            <StepHeader
              title="Catering"
              description="Compare menus and pricing per guest."
            />
            <div className="grid two">
              {services.catering.map((item) => (
                <div className="card" key={item.id}>
                  <h3>{item.name}</h3>
                  <p>${item.price} per guest</p>
                  <p>Rating: {ratings(item.rating)}</p>
                  <button className="btn ghost" type="button" onClick={() => addToCart(item)}>
                    Add to cart
                  </button>
                </div>
              ))}
            </div>
            <StepActions onNext={next} onSkip={skip} />
          </div>
        )}

        {stepIndex === 5 && (
          <div className="step">
            <StepHeader
              title="Decorators"
              description="Book curated decor teams aligned with your theme."
            />
            <div className="grid two">
              {services.decorators.map((item) => (
                <div className="card" key={item.id}>
                  <h3>{item.name}</h3>
                  <p>Starting at ${item.price}</p>
                  <p>Rating: {ratings(item.rating)}</p>
                  <button className="btn ghost" type="button" onClick={() => addToCart(item)}>
                    Add to cart
                  </button>
                </div>
              ))}
            </div>
            <StepActions onNext={next} onSkip={skip} />
          </div>
        )}

        {stepIndex === 6 && (
          <div className="step">
            <StepHeader
              title="Special events"
              description="Add memorable experiences like live music or send-off moments."
            />
            <div className="grid two">
              {services.specialEvents.map((item) => (
                <div className="card" key={item.id}>
                  <h3>{item.name}</h3>
                  <p>${item.price}</p>
                  <p>Rating: {ratings(item.rating)}</p>
                  <button className="btn ghost" type="button" onClick={() => addToCart(item)}>
                    Add to cart
                  </button>
                </div>
              ))}
            </div>
            <StepActions onNext={next} onSkip={skip} />
          </div>
        )}

        {stepIndex === 7 && (
          <div className="step">
            <StepHeader
              title="Cart"
              description="Review your selections before checkout."
            />
            <div className="card">
              {cart.length === 0 ? (
                <p>No items added yet. Continue to explore vendors.</p>
              ) : (
                <ul className="cart-list">
                  {cart.map((item, index) => (
                    <li key={`${item.name}-${index}`}>
                      <span>{item.name}</span>
                      <span>${item.price}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="cart-total">
                <strong>Total</strong>
                <span>${total}</span>
              </div>
            </div>
            <StepActions onNext={next} onSkip={skip} nextLabel="Proceed to checkout" />
          </div>
        )}

        {stepIndex === 8 && (
          <div className="step">
            <StepHeader
              title="Checkout"
              description="SecurePay gateway with fraud monitoring and instant confirmations."
            />
            <div className="grid two">
              <div className="card">
                <h3>Payment</h3>
                <label>
                  Cardholder name
                  <input type="text" placeholder="Alex Taylor" />
                </label>
                <label>
                  Card number
                  <input type="text" placeholder="1234 5678 9101 1121" />
                </label>
                <div className="grid two">
                  <label>
                    Expiry
                    <input type="text" placeholder="08/28" />
                  </label>
                  <label>
                    CVC
                    <input type="text" placeholder="123" />
                  </label>
                </div>
                <button className="btn primary" type="button">
                  Pay now
                </button>
              </div>
              <div className="card summary">
                <h3>Order summary</h3>
                <ul>
                  {cart.map((item, index) => (
                    <li key={`${item.name}-${index}`}>
                      <span>{item.name}</span>
                      <span>${item.price}</span>
                    </li>
                  ))}
                </ul>
                <div className="cart-total">
                  <strong>Total</strong>
                  <span>${total}</span>
                </div>
                <p className="fine-print">
                  Payments are processed through our PCI-compliant gateway with vendor payouts scheduled after
                  completion.
                </p>
              </div>
            </div>
            <StepActions onNext={next} onSkip={skip} nextLabel="Finish" />
          </div>
        )}
      </main>

      <section className="panels">
        <h2>Admin & Vendor panels</h2>
        <div className="grid three">
          <PanelCard
            title="Admin controls"
            items={["User management", "Booking approvals", "Revenue reporting", "Dispute resolution"]}
          />
          <PanelCard
            title="Vendor console"
            items={["Listing management", "Availability calendar", "Order fulfillment", "Payout tracking"]}
          />
          <PanelCard
            title="Ratings"
            items={["Verified reviews", "Service scorecards", "Average ratings", "Response workflows"]}
          />
        </div>
      </section>
    </div>
  );
}
