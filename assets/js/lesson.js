// Make all tables striped by default.
$("table").addClass("table table-striped");


// Handle foldable challenges and solutions (on click and at start).
$(".solution").click(function(event) {
    var trigger = $(event.target).has(".fold-unfold").size() > 0
               || $(event.target).filter(".fold-unfold, .solution-label").size() > 0;
    if (trigger) {
        $(">*:not(h2)", this).toggle(400);
        $(">h2>span.fold-unfold", this).toggleClass("glyphicon-collapse-down glyphicon-collapse-up");
        var label = $(">h2>span.solution-label", this);
        label.text(label.text() === "Show me the solution" ? "Hide the solution" : "Show me the solution");
        event.stopPropagation();
    }
});
$(".solution").each(function() {
    $(">*:not(h2)", this).toggle();
    var h2 = $("h2:first", this);
    if (h2.text().trim() === "Solution") {
        h2.html("<span class='solution-label'>Show me the solution</span>");
    }
    h2.append("<span class='fold-unfold glyphicon glyphicon-collapse-down'></span>");
});


// List the sections of an episode below its overview box.
$("article > blockquote.objectives").first().each(function() {
    var headings = $(this).nextAll("h2, h3").filter("[id]");
    if (headings.length < 2) {
        return;
    }
    var list = $("<ul>");
    var insideSection = false;
    headings.each(function() {
        var link = $("<a>").attr("href", "#" + this.id).text($(this).text());
        if (this.tagName === "H2") {
            insideSection = true;
        }
        $("<li>").toggleClass("subsection", insideSection && this.tagName === "H3").append(link).appendTo(list);
    });
    $("<nav class='episode-contents'>").append("<strong>In this episode</strong>", list).insertAfter(this);
});


// Show a "Back to top" link after scrolling down.
$("<a class='back-to-top' href='#'>&uarr; Back to top</a>").appendTo("body").hide();
$(window).scroll(function() {
    $(".back-to-top").toggle($(document).scrollTop() > 600);
});


// Handle searches.
// Relies on document having 'meta' element with name 'search-domain'.
function google_search() {
  var query = document.getElementById("google-search").value;
  var domain = $("meta[name=search-domain]").attr("value");
  window.open("https://www.google.com/search?q=" + query + "+site:" + domain);
}

// function to shrink the life cycle bar when scrolling
$(function(){
    $('#life-cycle').data('size','big');
});

$(window).scroll(function(){
    if($(document).scrollTop() > 0)
    {
        if($('#life-cycle').data('size') == 'big')
        {
            $('#life-cycle').data('size','small');
            $('#life-cycle').stop().animate({
                padding: '5px'
            },100);
        }
    }
    else
    {
        if($('#life-cycle').data('size') == 'small')
        {
            $('#life-cycle').data('size','big');
            $('#life-cycle').stop().animate({
                padding: '15px'
            },100);
        }
    }
});
