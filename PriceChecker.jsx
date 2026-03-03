import React, { useState, useEffect } from 'react';
import './App.css';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';

function PriceChecker() {
    useEffect(() => {
        document.title = 'Price Checker';
    }, []);

    const [productData, setProductData] = useState(null);

    return (
        <div className="price-checker">
            <h1>Price Checker</h1>
            <div className="grid">
                <ProductDetails onCalculate={setProductData} onReset={() => setProductData(null)} />

                {productData ? (
                    <BillingDetails data={productData} />
                ) : (
                    <div className="billing-details">
                        <h2>Billing Details</h2>
                        <p className="muted">No data yet. Fill product details and click Calculate.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PriceChecker;    