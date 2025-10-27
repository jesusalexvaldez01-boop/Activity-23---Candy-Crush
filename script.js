$(document).ready(function() {
   
    $(".candy").click(function() {
        $(this).fadeOut(300);
    });

   
    $(".reset").click(function() {
        $(".candy").fadeIn(300);
    });
});
