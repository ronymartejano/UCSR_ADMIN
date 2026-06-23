(function($) {
  "use strict"; // Start of use strict

  // Toggle the side navigation
  $("#sidebarToggle, #sidebarToggleTop").on('click', function(e) {
    $("body").toggleClass("sidebar-toggled");
    $(".sidebar").toggleClass("toggled");
    if ($(".sidebar").hasClass("toggled")) {
      $('.sidebar .collapse').collapse('hide');
    };
  });

  // Close any open menu accordions when window is resized below 768px
  $(window).resize(function() {
    if ($(window).width() < 768) {
      $('.sidebar .collapse').collapse('hide');
    };
    
    // Toggle the side navigation when window is resized below 480px
    if ($(window).width() < 480 && !$(".sidebar").hasClass("toggled")) {
      $("body").addClass("sidebar-toggled");
      $(".sidebar").addClass("toggled");
      $('.sidebar .collapse').collapse('hide');
    };
  });

  // Prevent the content wrapper from scrolling when the fixed side navigation hovered over
  $('body.fixed-nav .sidebar').on('mousewheel DOMMouseScroll wheel', function(e) {
    if ($(window).width() > 768) {
      var e0 = e.originalEvent,
        delta = e0.wheelDelta || -e0.detail;
      this.scrollTop += (delta < 0 ? 1 : -1) * 30;
      e.preventDefault();
    }
  });

  // Scroll to top button appear
  $(document).on('scroll', function() {
    var scrollDistance = $(this).scrollTop();
    if (scrollDistance > 100) {
      $('.scroll-to-top').fadeIn();
    } else {
      $('.scroll-to-top').fadeOut();
    }
  });

  // Smooth scrolling using jQuery easing
  $(document).on('click', 'a.scroll-to-top', function(e) {
    var $anchor = $(this);
    $('html, body').stop().animate({
      scrollTop: ($($anchor.attr('href')).offset().top)
    }, 1000, 'easeInOutExpo');
    e.preventDefault();
  });

  // ==========================================
  // LIVE TIME & DATE ENGINE
  // ==========================================
  function updateDashboardDateTime() {
    var now = new Date();

    // Format Date for the Philippines -> "Jun 18, 2026"
    var dateOptions = { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric'
    };
    var formattedDate = now.toLocaleDateString('en-PH', dateOptions);

    // Format Time for the Philippines -> Standard 12-hour format with AM/PM (e.g., "8:59:05 AM")
    var timeOptions = {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true // Set to false if you prefer 24-hour style military format
    };
    var formattedTime = now.toLocaleTimeString('en-PH', timeOptions);

    // Update elements cleanly using jQuery selectors
    $('#current-date').text(formattedDate);
    $('#current-time').text(formattedTime);
  }

  // Initialize immediately on document load
  updateDashboardDateTime();
  
  // Set interval to tick every 1 second
  setInterval(updateDashboardDateTime, 1000);

})(jQuery); // End of use strict

