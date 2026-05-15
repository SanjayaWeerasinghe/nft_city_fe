
$(document).on('ready', function () {
    // Setting Toggles
    $(".LightModeBtn").click(function(){
        $("body").toggleClass("LightMode");
        if ($('body').hasClass( "LightMode" )) {
            $(this).text("Dark Mode");
            $(".dropdown-menu").removeClass("dropdown-menu-dark");
            $(".dropdown button").removeClass("text-white");
        } else {
            $(this).text("Light Mode");
            $(".dropdown-menu").addClass("dropdown-menu-dark");
            $(".dropdown button").addClass("text-white");
        }
    });

    $(".menu-btn").click(function (e) {
        //$(".menulist").animate({width:"280px"},500);
        if ($(".menulist").hasClass("mnopen")) {
            $(".menulist").removeClass("mnopen");
        } else {
            $(".menulist").addClass("mnopen");
        }
        e.preventDefault();
        $("#pop-searchbox").hide();
    });
    $(".ov").click(function () {
        $(".menulist").removeClass("mnopen");
    });
    $(".mlink").click(function () {
        $(".menulist").removeClass("mnopen");
    });
    $(".mlabel").click(function () {
        $(".menulist").removeClass("mnopen");
    });


    $(".vertical-center-4").slick({
        dots: true,
        vertical: true,
        centerMode: true,
        slidesToShow: 4,
        slidesToScroll: 2
    });
    $(".vertical-center-3").slick({
        dots: true,
        vertical: true,
        centerMode: true,
        slidesToShow: 3,
        slidesToScroll: 3
    });
    $(".vertical-center-2").slick({
        dots: true,
        vertical: true,
        centerMode: true,
        slidesToShow: 2,
        slidesToScroll: 2
    });
    $(".vertical-center").slick({
        dots: true,
        vertical: true,
        centerMode: true,
    });
    $(".vertical").slick({
        dots: true,
        vertical: true,
        slidesToShow: 3,
        slidesToScroll: 3
    });
    $(".regular").slick({
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 3
    });
    $(".center").slick({
        dots: true,
        infinite: true,
        centerMode: true,
        slidesToShow: 5,
        slidesToScroll: 3
    });
    $(".lazy").slick({
        lazyLoad: 'ondemand', // ondemand progressive anticipated
        infinite: true
    });
});

filterSelection("all")

function filterSelection(c) {
    var x, i;
    x = document.getElementsByClassName("tp");
    if (c == "all") c = "";
    for (i = 0; i < x.length; i++) {
        w3RemoveClass(x[i], "show");
        if (x[i].className.indexOf(c) > -1) w3AddClass(x[i], "show");
    }
}

function w3AddClass(element, name) {
    var i, arr1, arr2;
    arr1 = element.className.split(" ");
    arr2 = name.split(" ");
    for (i = 0; i < arr2.length; i++) {
        if (arr1.indexOf(arr2[i]) == -1) {
            element.className += " " + arr2[i];
        }
    }
}

function w3RemoveClass(element, name) {
    var i, arr1, arr2;
    arr1 = element.className.split(" ");
    arr2 = name.split(" ");
    for (i = 0; i < arr2.length; i++) {
        while (arr1.indexOf(arr2[i]) > -1) {
            arr1.splice(arr1.indexOf(arr2[i]), 1);
        }
    }
    element.className = arr1.join(" ");
}

// Add active class to the current button (highlight it)
var btnContainer = document.getElementById("btncontainer");
var btns = btnContainer.getElementsByClassName("btnfilter");

for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
        var current = document.getElementsByClassName("active");
        current[1].className = current[1].className.replace(" active", "");
        this.className += " active";
    });
}
