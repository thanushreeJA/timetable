
$(document).ready(function() {

    // Highlight the current page
    let page = window.location.pathname.split("/").pop();

    $("nav a").each(function() {
        if ($(this).attr("href") === page) {
            $(this).css("color", "#f9c74f");
        }
    });

    // Contact form submission
    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val();

        $("#result").html(
            "<h3>Thank you, " +
            $("<div>").text(name).html() +
            "! Your form has been submitted successfully.</h3>"
        );

        $("#contactForm")[0].reset();
    });

});

// Print resume
function printResume() {
    window.print();
}
