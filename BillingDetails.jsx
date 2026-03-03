function BillingDetails({ data }) {
    const fmt = (v) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);

    return (
        <div className="billing-details" aria-live="polite">
            <h2>Billing Details</h2>
            <p className="muted">Product Name</p>
            <p>{data.productName}</p>
            <p className="muted">Quantity</p>
            <p>{data.quantity}</p>
            <p className="muted">Unit Price</p>
            <p>{fmt(data.unitPrice)}</p>
            <p className="total">Total: {fmt(data.total)}</p>
        </div>
    );
}

export default BillingDetails;