$(document).ready(function () {

    $(".accodionmain p").click(function () {
        $(this).toggleClass('active');
        $(this).next(".accordionshow").slideToggle();
        $(this).find('i').toggleClass('fa-chevron-up fa-chevron-down');
        $(this).parent().siblings().find('p').removeClass('active');
        $(this).parent().siblings().find('.accordionshow').slideUp();
        $(this).parent().siblings().find('i')
            .removeClass('fa-chevron-up')
            .addClass('fa-chevron-down');
    });

    $('.form-btn').click(function () {
        var name = $('.nameval').val();
        var email = $('.emailval').val();
        var phone = $('.phoneval').val();
        var date = $('.dateval').val();
        var dept = $('.deptval').val();
        var doctor = $('.doctorval').val();
        var message = $('.messageval').val();

        if (name == "" || email == "" || phone == "" || date == "") {
            alert('Please Enter Details');
        }
        else {
            $('.form').fadeIn();
            $('.name').text(name);
            $('.email').text(email);
            $('.phone').text(phone);
            $('.date').text(date);
            $('.dept').text(dept);
            $('.doctor').text(doctor);
            $('.messageval').text(message);
        }
        $('.close-btn').click(function () {
            $('.form').fadeOut();
        });
    });
    $('.form').click(function () {
        $('.form').fadeOut();
    });

    $('.nav li a').click(function () {
        $('.nav li').removeClass('active');
        $(this).parent().addClass('active');
    });
    $('.nav li a').dblclick(function () {
        $(this).parent().removeClass('active');
    });

    $("#getStarted").click(function ()
     { 
        var email = $("#email").val().trim(); 
        var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/; 
        if (email === "") {
             $("#errorMsg").text("Email is required").show(); 
            } 
        else if (!email.match(emailPattern)) {
             $("#errorMsg").text("Enter valid email").show();
             } 
        else { 
            $("#errorMsg").hide(); 
            alert("Success! ✅"); 
        } 
    });
});