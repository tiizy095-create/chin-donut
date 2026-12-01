
function checkout() {

    // Get values
    const price = Number(document.getElementById("product").value);
    const quantity = Number(document.getElementById("quantity").value);
    const premium = document.getElementById("premium").checked;
    const customerType = document.getElementById("customerType").value;

    // Compute subtotal
    let subtotal = price * quantity;

    // Premium Discount (Activity 1)
    let premiumDiscount = 0;

    if (premium && subtotal >= 300) {
        premiumDiscount = subtotal * 0.05;
    } else if (premium) {
        premiumDiscount = subtotal * 0.03;
    }

    // Customer Discount (Activity 3)
    let customerDiscount = 0;

    switch (customerType) {

        case "student":
            customerDiscount = subtotal * 0.10;
            break;

        case "senior":
            customerDiscount = subtotal * 0.20;
            break;

        case "pwd":
            customerDiscount = subtotal * 0.20;
            break;

        default:
            customerDiscount = 0;
    }

    // Total Discount
    let totalDiscount = premiumDiscount + customerDiscount;

    // Total After Discount
    let total = subtotal - totalDiscount;

    // Shipping Fee (Activity 1)
    let shipping;

    if (total >= 400) {
        shipping = 0;
    } else {
        shipping = 50;
    }

    // Final Payment
    let finalTotal = total + shipping;

    // Delivery Message
    let delivery;

    if (shipping === 0) {
        delivery = "🚚 Free Delivery";
    } else {
        delivery = "🚚 Delivery Fee: ₱50";
    }

    // Display Results
    document.getElementById("subtotal").textContent =
        "Subtotal: ₱" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "Discount: ₱" + totalDiscount.toFixed(2);

    
    document.getElementById("total").textContent =
        "Total to Pay: ₱" + finalTotal.toFixed(2);

    if (shipping === 0) {

    document.getElementById("shipping").textContent =
        "Delivery Fee: FREE";

} else {

    document.getElementById("shipping").textContent =
        "Delivery Fee: ₱50";

}
}


// ===========================
// Activity 2
// ===========================

function checkStatus() {

    const status = document.getElementById("status").value;

    let message;

    switch (status) {

        case "received":
            message = "🍩 Your order has been received.";
            break;

        case "preparing":
            message = "👨‍🍳 Our team is preparing your donuts.";
            break;

        case "ready":
            message = "📦 Your order is ready for pickup.";
            break;

        case "delivered":
            message = "🎉 Your order has been delivered. Enjoy!";
            break;

        default:
            message = "Invalid status.";
    }

    document.getElementById("statusMessage").textContent = message;

}
