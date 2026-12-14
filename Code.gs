function doPost(event) {
  try {
    if (!event || !event.postData || typeof event.postData.contents !== "string") {
      return jsonResponse({ success: false, error: "A JSON request body is required." });
    }

    var request;
    try {
      request = JSON.parse(event.postData.contents);
    } catch (error) {
      return jsonResponse({ success: false, error: "Request body must be valid JSON." });
    }

    if (!request || typeof request !== "object" || Array.isArray(request)) {
      return jsonResponse({ success: false, error: "Request body must be a JSON object." });
    }

    var expectedSecret = PropertiesService.getScriptProperties()
      .getProperty("GOOGLE_APPS_SCRIPT_SHARED_SECRET");
    if (!expectedSecret || !constantTimeEquals(request.sharedSecret, expectedSecret)) {
      return jsonResponse({ success: false, error: "Unauthorized request." });
    }

    if (request.action === "place_order") {
      sendOrderEmail(request.data);
      return jsonResponse({ success: true });
    }
    if (request.action === "contact_enquiry") {
      var recipient = Session.getEffectiveUser().getEmail();
      if (!recipient) {
        return jsonResponse({ success: false, error: "Receiving email address is unavailable." });
      }
      sendContactEmail(request.data, recipient);
      return jsonResponse({ success: true });
    }
    return jsonResponse({ success: false, error: "Unsupported action." });
  } catch (error) {
    if (error && error.name === "ValidationError") {
      return jsonResponse({ success: false, error: error.message });
    }
    return jsonResponse({ success: false, error: "Unable to send the email notification." });
  }
}

function sendOrderEmail(data) {
  var order = validateOrder(data);
  var lines = [
    "Customer Name: " + order.customer.name,
    "Email: " + order.customer.email,
    "Phone Number: " + order.customer.phone,
    "Door Number: " + order.customer.doorNo,
    "Street Name: " + order.customer.street,
    "Town / City: " + order.customer.city,
    "District: " + order.customer.district,
    "State: " + order.customer.state,
    "Pincode: " + order.customer.pincode,
    "Order Type: " + order.orderType
  ];

  if (order.orderType === "Customized Order") {
    lines.push("Customization Details: " + order.customizationDetails);
  }
  if (order.hasUnpricedItems) {
    lines.push("Pricing: To be confirmed by RELAX BAKERY.");
  }

  lines.push("", "Products:");
  order.items.forEach(function (item, index) {
    var itemLines = [
      "",
      "Product " + (index + 1) + ": " + item.name,
      "Quantity: " + item.quantity
    ];
    if (item.imageUrl) {
      itemLines.splice(2, 0, "Product Image: " + item.imageUrl);
    }
    if (!order.hasUnpricedItems) {
      itemLines.push(
        "Individual Price: " + formatAmount(item.unitPrice),
        "Subtotal: " + formatAmount(item.subtotal)
      );
    }
    Array.prototype.push.apply(lines, itemLines);
    if (item.variant) {
      lines.push("Option: " + item.variant);
    }
  });
  lines.push(
    "",
    order.hasUnpricedItems
      ? "Total Amount: To be confirmed by RELAX BAKERY."
      : "Total Amount: " + formatAmount(order.totalAmount)
  );

  var htmlLines = [
    "<h2>RELAX BAKERY – New Customer Order</h2>",
    "<p><strong>Customer Name:</strong> " + escapeHtml(order.customer.name) + "</p>",
    "<p><strong>Email:</strong> " + escapeHtml(order.customer.email) + "</p>",
    "<p><strong>Phone Number:</strong> " + escapeHtml(order.customer.phone) + "</p>",
    "<p><strong>Door Number:</strong> " + escapeHtml(order.customer.doorNo) + "</p>",
    "<p><strong>Street Name:</strong> " + escapeHtml(order.customer.street) + "</p>",
    "<p><strong>Town / City:</strong> " + escapeHtml(order.customer.city) + "</p>",
    "<p><strong>District:</strong> " + escapeHtml(order.customer.district) + "</p>",
    "<p><strong>State:</strong> " + escapeHtml(order.customer.state) + "</p>",
    "<p><strong>Pincode:</strong> " + escapeHtml(order.customer.pincode) + "</p>",
    "<p><strong>Order Type:</strong> " + escapeHtml(order.orderType) + "</p>"
  ];
  if (order.orderType === "Customized Order") {
    htmlLines.push(
      "<p><strong>Customization Details:</strong> " +
      escapeHtml(order.customizationDetails) + "</p>"
    );
  }
  if (order.hasUnpricedItems) {
    htmlLines.push("<p><strong>Pricing:</strong> To be confirmed by RELAX BAKERY.</p>");
  }
  htmlLines.push("<h3>Products</h3><ul>");
  order.items.forEach(function (item) {
    htmlLines.push(
      "<li>" +
      (item.imageUrl
        ? "<img src=\"" + escapeHtml(item.imageUrl) + "\" alt=\"" +
          escapeHtml(item.name) + "\" width=\"160\"><br>"
        : "") + "<strong>" +
      escapeHtml(item.name) + "</strong>" +
      (item.variant ? " (" + escapeHtml(item.variant) + ")" : "") +
      "<br>Quantity: " + item.quantity +
      (order.hasUnpricedItems ? "" :
        "<br>Individual Price: " + formatAmount(item.unitPrice) +
        "<br>Subtotal: " + formatAmount(item.subtotal)) + "</li>"
    );
  });
  htmlLines.push(
    "</ul><p><strong>Total Amount: " +
    (order.hasUnpricedItems
      ? "To be confirmed by RELAX BAKERY."
      : formatAmount(order.totalAmount)) + "</strong></p>"
  );

  MailApp.sendEmail({
    to: order.customer.email,
    subject: "RELAX BAKERY – New Customer Order",
    body: lines.join("\n"),
    htmlBody: htmlLines.join("")
  });
}

function sendContactEmail(data, recipient) {
  var enquiry = validateContact(data);
  var body = [
    "Customer Name: " + enquiry.name,
    "Email: " + enquiry.email,
    "Phone Number: " + enquiry.phone,
    "",
    "Message:",
    enquiry.message
  ].join("\n");

  MailApp.sendEmail({
    to: recipient,
    subject: "RELAX BAKERY – New Contact Enquiry",
    body: body
  });
}

function validateContact(data) {
  var value = requireObject(data, "Contact details");
  var enquiry = {
    name: requiredText(value.name, "Customer name", 120),
    email: requiredText(value.email, "Email", 254),
    phone: requiredText(value.phone, "Phone number", 40),
    message: requiredText(value.message, "Message", 5000)
  };
  validateEmail(enquiry.email);
  validatePhone(enquiry.phone);
  return enquiry;
}

function validateOrder(data) {
  var value = requireObject(data, "Order details");
  var rawCustomer = requireObject(value.customer, "Customer details");
  var customer = {
    name: requiredText(rawCustomer.name, "Customer name", 120),
    email: requiredText(rawCustomer.email, "Email", 254),
    phone: requiredText(rawCustomer.phone, "Phone number", 40),
    doorNo: requiredText(rawCustomer.doorNo, "Door number", 120),
    street: requiredText(rawCustomer.street, "Street name", 180),
    city: requiredText(rawCustomer.city, "Town / city", 120),
    district: requiredText(rawCustomer.district, "District", 120),
    state: requiredText(rawCustomer.state, "State", 120),
    pincode: requiredText(rawCustomer.pincode, "Pincode", 6)
  };
  validateEmail(customer.email);
  validatePhone(customer.phone);
  if (!/^\d{6}$/.test(customer.pincode)) {
    validationError("Enter a valid 6-digit pincode.");
  }

  if (value.orderType !== "Customized Order" && value.orderType !== "Box Packing") {
    validationError("Choose a valid order type.");
  }
  var customizationDetails =
    typeof value.customizationDetails === "string" ? value.customizationDetails.trim() : "";
  if (customizationDetails.length > 2000) {
    validationError("Customization details are too long.");
  }
  if (value.orderType === "Customized Order" && !customizationDetails) {
    validationError("Customization details are required.");
  }

  if (!Array.isArray(value.items) || value.items.length < 1 || value.items.length > 50) {
    validationError("The order must contain at least one valid product.");
  }
  var items = value.items.map(function (entry) {
    var item = requireObject(entry, "Order item");
    var name = requiredText(item.name, "Product name", 160);
    var imageUrl = typeof item.imageUrl === "string" ? item.imageUrl.trim() : "";
    if (imageUrl.length > 2000 || (imageUrl && !/^https:\/\/[^\s]+$/i.test(imageUrl))) {
      validationError("Product image URL is invalid.");
    }
    var quantity = item.quantity;
    var unitPrice = item.unitPrice;
    var subtotal = item.subtotal;
    if (typeof quantity !== "number" || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 9999) {
      validationError("A product quantity is invalid.");
    }
    if (unitPrice === undefined && subtotal === undefined) {
      return {
        name: name,
        imageUrl: imageUrl,
        quantity: quantity,
        variant: typeof item.variant === "string" ? item.variant.trim() : ""
      };
    }
    if (typeof unitPrice !== "number" || !Number.isFinite(unitPrice) || unitPrice < 0 ||
        typeof subtotal !== "number" || !Number.isFinite(subtotal)) {
      validationError("A product price is invalid.");
    }
    if (subtotal !== unitPrice * quantity) {
      validationError("A product subtotal is invalid.");
    }
    return {
      name: name,
      imageUrl: imageUrl,
      quantity: quantity,
      unitPrice: unitPrice,
      subtotal: subtotal,
      variant: typeof item.variant === "string" ? item.variant.trim() : ""
    };
  });

  var hasUnpricedItems = items.some(function (item) {
    return item.unitPrice === undefined;
  });
  var totalAmount = value.totalAmount;
  var calculatedTotal = items.reduce(function (sum, item) {
    return sum + (item.subtotal || 0);
  }, 0);
  if (hasUnpricedItems) {
    if (totalAmount !== undefined) {
      validationError("An order with unpriced products must not include a total.");
    }
  } else if (
    typeof totalAmount !== "number" ||
    !Number.isFinite(totalAmount) ||
    totalAmount !== calculatedTotal
  ) {
    validationError("Order total is invalid.");
  }

  return {
    customer: customer,
    orderType: value.orderType,
    customizationDetails: value.orderType === "Customized Order" ? customizationDetails : "",
    items: items,
    totalAmount: hasUnpricedItems ? undefined : totalAmount,
    hasUnpricedItems: hasUnpricedItems
  };
}

function requireObject(value, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    validationError(label + " are required.");
  }
  return value;
}

function requiredText(value, label, maxLength) {
  if (typeof value !== "string" || !value.trim()) {
    validationError(label + " is required.");
  }
  var text = value.trim();
  if (text.length > maxLength) {
    validationError(label + " is too long.");
  }
  return text;
}

function validateEmail(email) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    validationError("Enter a valid email address.");
  }
}

function validatePhone(phone) {
  var digits = phone.replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    validationError("Enter a valid phone number.");
  }
}

function validationError(message) {
  var error = new Error(message);
  error.name = "ValidationError";
  throw error;
}

function constantTimeEquals(actual, expected) {
  if (typeof actual !== "string" || actual.length !== expected.length) {
    return false;
  }
  var difference = 0;
  for (var index = 0; index < expected.length; index += 1) {
    difference |= actual.charCodeAt(index) ^ expected.charCodeAt(index);
  }
  return difference === 0;
}

function formatAmount(amount) {
  return "INR " + Number(amount).toFixed(2);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    }[character];
  });
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
