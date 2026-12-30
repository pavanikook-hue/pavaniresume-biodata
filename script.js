$(document).ready(function () {

    // Welcome message
    alert("Welcome to Pavani S's Personal Portfolio!");

    // Navigation hover effect
    $(".nav-links a").hover(
        function () {
            $(this).css("color", "#e5ad45");
        },
        function () {
            $(this).css("color", "white");
        }
    );

    // Contact form submission
    $("#contactForm").on("submit", function (event) {
        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        this.reset();
    });

    // Back to Top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $("#backToTop").fadeIn();
        } else {
            $("#backToTop").fadeOut();
        }
    });

    $("#backToTop").click(function () {
        $("html, body").animate({
            scrollTop: 0
        }, 800);
    });

});
