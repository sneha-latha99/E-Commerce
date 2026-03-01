$(document).ready(function() {
$('#contactForm').on('submit', function(e) {
e.preventDefault();
if (validateContactForm()) {
showSuccessMessage('Message sent successfully!');
this.reset();
}
});
$('#checkoutForm').on('submit', function(e) {
e.preventDefault();
if (validateCheckoutForm()) {
processOrder();
}
});
$('#loginForm').on('submit', function(e) {
e.preventDefault();
if (validateLoginForm()) {
showSuccessMessage('Login successful!');
}
});
$('#registerForm').on('submit', function(e) {
e.preventDefault();
if (validateRegisterForm()) {
showSuccessMessage('Registration successful!');
}
});
$('#newsletterForm').on('submit', function(e) {
e.preventDefault();
if (validateNewsletterForm()) {
showSuccessMessage('Subscribed successfully!');
this.reset();
}
});
$('input, textarea, select').on('blur', function() {
validateField($(this));
});
$('input, textarea, select').on('focus', function() {
$(this).removeClass('is-invalid is-valid');
$(this).siblings('.invalid-feedback').remove();
});
});
function validateField($field) {
let fieldId = $field.attr('id');
let value = $field.val();
let isValid = true;
let errorMessage = '';
if ($field.prop('required') && !value) {
isValid = false;
errorMessage = 'This field is required';
}
else if ($field.attr('type') === 'email' && value) {
if (!isValidEmail(value)) {
isValid = false;
errorMessage = 'Please enter a valid email address';
}
}
else if (fieldId === 'phone' && value) {
if (!isValidPhone(value)) {
isValid = false;
errorMessage = 'Please enter a valid 10-digit phone number';
}
}
else if (fieldId === 'zip' && value) {
if (!isValidZip(value)) {
isValid = false;
errorMessage = 'Please enter a valid 5-digit ZIP code';
}
}
else if ((fieldId === 'firstName' || fieldId === 'lastName' || fieldId === 'name') && value) {
if (value.length < 2) {
isValid = false;
errorMessage = 'Must be at least 2 characters';
}
}
else if ($field.attr('type') === 'password' && value) {
if (value.length < 6) {
isValid = false;
errorMessage = 'Password must be at least 6 characters';
}
}
else if (fieldId === 'message' && value) {
if (value.length < 10) {
isValid = false;
errorMessage = 'Message must be at least 10 characters';
}
}
else if (fieldId === 'cardNumber' && value) {
if (!isValidCreditCard(value)) {
isValid = false;
errorMessage = 'Please enter a valid card number';
}
}
else if (fieldId === 'cvv' && value) {
if (!isValidCVV(value)) {
isValid = false;
errorMessage = 'Please enter a valid CVV';
}
}
else if (fieldId === 'expiry' && value) {
if (!isValidExpiry(value)) {
isValid = false;
errorMessage = 'Please enter a valid expiry date (MM/YY)';
}
}
if (value) {
if (isValid) {
$field.removeClass('is-invalid').addClass('is-valid');
$field.siblings('.invalid-feedback').remove();
} else {
$field.removeClass('is-valid').addClass('is-invalid');
if (!$field.siblings('.invalid-feedback').length) {
$field.after(`<div class="invalid-feedback">${errorMessage}</div>`);
}
}
} else {
$field.removeClass('is-valid is-invalid');
$field.siblings('.invalid-feedback').remove();
}
return isValid;
}
function validateContactForm() {
let isValid = true;
let name = $('#name, #contactName').val();
if (!name || name.length < 2) {
showFieldError('#name, #contactName', 'Name must be at least 2 characters');
isValid = false;
}
let email = $('#email, #contactEmail').val();
if (!email || !isValidEmail(email)) {
showFieldError('#email, #contactEmail', 'Please enter a valid email address');
isValid = false;
}
let message = $('#message, #contactMessage').val();
if (!message || message.length < 10) {
showFieldError('#message, #contactMessage', 'Message must be at least 10 characters');
isValid = false;
}

return isValid;
}
function validateCheckoutForm() {
let isValid = true;
let requiredFields = [
{ selector: '#firstName', message: 'First name is required' },
{ selector: '#lastName', message: 'Last name is required' },
{ selector: '#email', message: 'Email is required' },
{ selector: '#phone', message: 'Phone number is required' },
{ selector: '#address', message: 'Address is required' },
{ selector: '#city', message: 'City is required' },
{ selector: '#state', message: 'Please select a state' },
{ selector: '#zip', message: 'ZIP code is required' }
];
requiredFields.forEach(field => {
let value = $(field.selector).val();
if (!value) {
showFieldError(field.selector, field.message);
isValid = false;
}
});
let email = $('#email').val();
if (email && !isValidEmail(email)) {
showFieldError('#email', 'Please enter a valid email address');
isValid = false;
}
let phone = $('#phone').val();
if (phone && !isValidPhone(phone)) {
showFieldError('#phone', 'Please enter a valid 10-digit phone number');
isValid = false;
}
let zip = $('#zip').val();
if (zip && !isValidZip(zip)) {
showFieldError('#zip', 'Please enter a valid 5-digit ZIP code');
isValid = false;
}
if (!$('#terms').is(':checked')) {
showFieldError('#terms', 'You must agree to the terms and conditions');
isValid = false;
}
let paymentMethod = $('input[name="paymentMethod"]:checked').val();
if (!paymentMethod) {
alert('Please select a payment method');
isValid = false;
}
if (paymentMethod === 'credit') {
let cardNumber = $('#cardNumber').val();
let expiry = $('#expiry').val();
let cvv = $('#cvv').val();
if (!cardNumber || !isValidCreditCard(cardNumber)) {
showFieldError('#cardNumber', 'Please enter a valid card number');
isValid = false;
}
if (!expiry || !isValidExpiry(expiry)) {
showFieldError('#expiry', 'Please enter a valid expiry date (MM/YY)');
isValid = false;
}
if (!cvv || !isValidCVV(cvv)) {
showFieldError('#cvv', 'Please enter a valid CVV');
isValid = false;
}
}
return isValid;
}
function validateLoginForm() {
let isValid = true;
let email = $('#loginEmail').val();
let password = $('#loginPassword').val();

if (!email) {
showFieldError('#loginEmail', 'Email is required');
isValid = false;
} else if (!isValidEmail(email)) {
showFieldError('#loginEmail', 'Please enter a valid email');
isValid = false;
}

if (!password) {
showFieldError('#loginPassword', 'Password is required');
isValid = false;
}
return isValid;
}
function validateRegisterForm() {
let isValid = true;
let name = $('#regName').val();
let email = $('#regEmail').val();
let password = $('#regPassword').val();
let confirm = $('#regConfirm').val();
if (!name || name.length < 2) {
showFieldError('#regName', 'Name must be at least 2 characters');
isValid = false;
}

if (!email) {
showFieldError('#regEmail', 'Email is required');
isValid = false;
} else if (!isValidEmail(email)) {
showFieldError('#regEmail', 'Please enter a valid email');
isValid = false;
}

if (!password) {
showFieldError('#regPassword', 'Password is required');
isValid = false;
} else if (password.length < 6) {
showFieldError('#regPassword', 'Password must be at least 6 characters');
isValid = false;
}

if (password !== confirm) {
showFieldError('#regConfirm', 'Passwords do not match');
isValid = false;
}

return isValid;
}
function validateNewsletterForm() {
let isValid = true;

let email = $('#newsletterEmail').val();

if (!email) {
showFieldError('#newsletterEmail', 'Email is required');
isValid = false;
} else if (!isValidEmail(email)) {
showFieldError('#newsletterEmail', 'Please enter a valid email');
isValid = false;
}
return isValid;
}
function showFieldError(selector, message) {
$(selector).addClass('is-invalid');
$(selector).siblings('.invalid-feedback').remove();
if ($(selector).is(':checkbox')) {
$(selector).parent().append(`<div class="invalid-feedback">${message}</div>`);
} else {
$(selector).after(`<div class="invalid-feedback">${message}</div>`);
}
}
function isValidEmail(email) {
let re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
return re.test(email);
}
function isValidPhone(phone) {
let re = /^\d{10}$/;
return re.test(phone.replace(/[^0-9]/g, ''));
}
function isValidZip(zip) {
let re = /^\d{5}$/;
return re.test(zip);
}
function isValidCreditCard(cardNumber) {
cardNumber = cardNumber.replace(/[\s-]/g, '');
if (!/^\d+$/.test(cardNumber)) return false;
if (cardNumber.length < 13 || cardNumber.length > 19) return false;
let sum = 0;
let alternate = false;
for (let i = cardNumber.length - 1; i >= 0; i--) {
let n = parseInt(cardNumber.charAt(i), 10);
if (alternate) {
n *= 2;
if (n > 9) n = (n % 10) + 1;
}
sum += n;
alternate = !alternate;
}
return (sum % 10 === 0);
}
