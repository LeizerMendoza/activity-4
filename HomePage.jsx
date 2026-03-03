import { useEffect } from "react";
import './App.css';

function HomePage() {
    useEffect(() => {
        document.title = 'Home';
    }, []);

    return (
        <div className="home-page home-hero">
            <section>
                <h1 style={{marginTop:0}}>Welcome — Price Checker</h1>
                <p className="notice">A small React app demonstrating conditional rendering, useEffect, and routing with a clean UI.</p>

                <h3>Concepts covered</h3>
                <ul>
                    <li><strong>Conditional Rendering:</strong> Show or hide components based on state (BillingDetails appears after Calculate).</li>
                    <li><strong>useEffect Hook:</strong> Run side effects such as updating <code>document.title</code> when pages mount.</li>
                    <li><strong>Routing:</strong> Use <code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, and <code>Link</code> to navigate without reloads.</li>
                </ul>
            </section>

            <aside className="billing-details">
                <h2>Quick Tips</h2>
                <p className="muted">Try the Price Checker to enter a product, quantity and unit price. Click <strong>Calculate</strong> to view billing details and total.</p>
            </aside>
        </div>
    );
}

export default HomePage;