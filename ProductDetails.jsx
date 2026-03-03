import { useState } from 'react';

export default function ProductDetails({ onCalculate, onReset }) {
    const [productName, setProductName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unitPrice, setUnitPrice] = useState('');

    const handleCalculate = (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const qty = parseFloat(quantity);
        const price = parseFloat(unitPrice);
        if (productName && !isNaN(qty) && !isNaN(price)) {
            const total = qty * price;
            onCalculate({ productName, quantity: qty, unitPrice: price, total });
        }
    };

    const handleReset = () => {
        setProductName('');
        setQuantity('');
        setUnitPrice('');
        onReset();
    };

    return (
        <div className="product-details">
            <h2>Product Details</h2>
            <p className="notice">Enter product info then click <strong>Calculate</strong>.</p>
            <form onSubmit={handleCalculate}>
                <label>
                    Product Name:
                    <input
                        type="text"
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        placeholder="e.g. Coffee Mug"
                        aria-label="Product Name"
                        required
                    />
                </label>

                <label>
                    Quantity:
                    <input
                        type="number"
                        min="0"
                        step="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="1"
                        aria-label="Quantity"
                        required
                    />
                </label>

                <label>
                    Unit Price:
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={unitPrice}
                        onChange={(e) => setUnitPrice(e.target.value)}
                        placeholder="0.00"
                        aria-label="Unit Price"
                        required
                    />
                </label>

                <div className="controls">
                    <button className="btn btn-primary" type="submit">Calculate</button>
                    <button type="button" className="btn btn-ghost" onClick={handleReset}>Reset</button>
                </div>
            </form>
        </div>
    );
}