import $ from 'jquery';
import './style.css';

$(function () {
  // Mobile navigation
  $('.menu-toggle').on('click', function () {
    const isOpen = $(this).hasClass('is-open');
    $(this).toggleClass('is-open', !isOpen).attr('aria-expanded', String(!isOpen));
    $('#main-nav').toggleClass('open', !isOpen);
  });
  $('#main-nav a').on('click', function () {
    $('.menu-toggle').removeClass('is-open').attr('aria-expanded', 'false');
    $('#main-nav').removeClass('open');
  });

  // Small toast helper
  let toastTimer;
  function showToast(message) {
    const $toast = $('.toast');
    $toast.text(message).addClass('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => $toast.removeClass('show'), 3200);
  }

  // Wallet connection demo modal
  function openWalletModal() {
    $('#wallet-modal').addClass('open').attr('aria-hidden', 'false');
    $('body').addClass('modal-open');
  }
  function closeWalletModal() {
    $('#wallet-modal').removeClass('open').attr('aria-hidden', 'true');
    $('body').removeClass('modal-open');
  }
  $('.wallet-trigger').on('click', openWalletModal);
  $('.modal-close, .modal-ok').on('click', closeWalletModal);
  $('#wallet-modal').on('click', function (event) {
    if (event.target === this) closeWalletModal();
  });
  $(document).on('keydown', function (event) {
    if (event.key === 'Escape') closeWalletModal();
  });

  // Newsletter forms (front-end demo only)
  $('.newsletter-form').on('submit', function (event) {
    event.preventDefault();
    const $form = $(this);
    const $input = $form.find('input[type="email"]');
    const value = ($input.val() || '').trim();
    const $feedback = $form.next('.form-feedback');
    if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      $feedback.text('Please enter a valid email address.').css('color', '#ffaaa8');
      $input.trigger('focus');
      return;
    }
    $feedback.text('Thanks for subscribing! This demo does not send emails.').css('color', '#caa3ff');
    $form[0].reset();
  });

  // Create-account validation. No account is stored or sent to a server.
  $('#create-account-form').on('submit', function (event) {
    event.preventDefault();
    const username = $('#username').val().trim();
    const email = $('#email').val().trim();
    const password = $('#password').val();
    const confirmPassword = $('#confirm-password').val();
    const $feedback = $('.account-feedback');
    $feedback.css('color', '#ffaaa8');

    if (username.length < 3) {
      $feedback.text('Username must contain at least 3 characters.');
      $('#username').trigger('focus');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $feedback.text('Please enter a valid email address.');
      $('#email').trigger('focus');
      return;
    }
    if (password.length < 6) {
      $feedback.text('Password must contain at least 6 characters.');
      $('#password').trigger('focus');
      return;
    }
    if (password !== confirmPassword) {
      $feedback.text('Passwords do not match.');
      $('#confirm-password').trigger('focus');
      return;
    }
    $feedback.css('color', '#caa3ff').text('Account details look good! Registration is a front-end demo only.');
    showToast('Form validated successfully. No account was created.');
    this.reset();
  });

  $('.login-demo-link').on('click', function (event) {
    event.preventDefault();
    showToast('Login is not included in this demo.');
  });

  // NFT category filter
  $('.filter-pill').on('click', function () {
    const filter = $(this).data('filter');
    $('.filter-pill').removeClass('active');
    $(this).addClass('active');
    $('.nft-card').each(function () {
      const matches = filter === 'all' || $(this).data('category') === filter;
      $(this).stop(true, true).toggle(matches);
    });
  });

  // Countdown demo: start at 59:59:59 and tick down.
  if ($('#hours').length) {
    let remaining = 59 * 60 * 60 + 59 * 60 + 59;
    window.setInterval(() => {
      if (remaining > 0) remaining -= 1;
      const hours = Math.floor(remaining / 3600);
      const minutes = Math.floor((remaining % 3600) / 60);
      const seconds = remaining % 60;
      $('#hours').text(String(hours).padStart(2, '0'));
      $('#minutes').text(String(minutes).padStart(2, '0'));
      $('#seconds').text(String(seconds).padStart(2, '0'));
    }, 1000);
  }

  // Avoid dead social links jumping the viewport.
  $('.social-links a').on('click', function (event) {
    event.preventDefault();
    showToast('Social links are placeholders in this demo.');
  });
});
