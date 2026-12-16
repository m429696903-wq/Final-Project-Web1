// زيتون — JavaScript interactions
// Mobile navigation, menu tabs, and front-end reservation form validation.

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', function () {
    navMenu.classList.toggle('open');
  });
}

// Switch between appetizer, main-course, and dessert categories.
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCategories = document.querySelectorAll('.menu-category');

menuTabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    menuTabs.forEach(function (item) { item.classList.remove('active'); });
    menuCategories.forEach(function (category) { category.classList.remove('active'); });

    tab.classList.add('active');
    const targetId = tab.getAttribute('data-target');
    const targetCategory = document.getElementById(targetId);
    if (targetCategory) targetCategory.classList.add('active');
  });
});

// The form demonstrates client-side validation; it does not store or send bookings.
const reservationForm = document.getElementById('reservation-form');

if (reservationForm) {
  const dateInput = document.getElementById('res-date');
  const now = new Date();
  const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .split('T')[0];
  dateInput.setAttribute('min', localToday);

  reservationForm.addEventListener('submit', function (event) {
    event.preventDefault();
    let isValid = true;

    const name = document.getElementById('res-name');
    const nameError = document.getElementById('name-error');
    if (name.value.trim().length < 2) {
      nameError.textContent = 'الرجاء إدخال الاسم كاملاً';
      isValid = false;
    } else {
      nameError.textContent = '';
    }

    const phone = document.getElementById('res-phone');
    const phoneError = document.getElementById('phone-error');
    const phoneValue = phone.value.trim();
    const phoneDigits = phoneValue.replace(/\D/g, '');
    if (!/^[+0-9\s-]+$/.test(phoneValue) || phoneDigits.length < 8 || phoneDigits.length > 15) {
      phoneError.textContent = 'رقم الهاتف غير صحيح';
      isValid = false;
    } else {
      phoneError.textContent = '';
    }

    const email = document.getElementById('res-email');
    const emailError = document.getElementById('email-error');
    if (email.value.trim() !== '' && !email.checkValidity()) {
      emailError.textContent = 'يرجى إدخال بريد إلكتروني صحيح';
      isValid = false;
    } else {
      emailError.textContent = '';
    }

    const date = document.getElementById('res-date');
    const dateError = document.getElementById('date-error');
    if (date.value === '' || date.value < localToday) {
      dateError.textContent = 'الرجاء اختيار تاريخ اليوم أو تاريخ لاحق';
      isValid = false;
    } else {
      dateError.textContent = '';
    }

    const time = document.getElementById('res-time');
    const timeError = document.getElementById('time-error');
    if (time.value === '') {
      timeError.textContent = 'الرجاء اختيار الوقت';
      isValid = false;
    } else {
      timeError.textContent = '';
    }

    const guests = document.getElementById('res-guests');
    const guestsError = document.getElementById('guests-error');
    if (guests.value === '') {
      guestsError.textContent = 'الرجاء اختيار عدد الضيوف';
      isValid = false;
    } else {
      guestsError.textContent = '';
    }

    if (isValid) {
      document.getElementById('success-box').classList.add('show');
      reservationForm.reset();
    }
  });
}
