$(document).ready(function () {
    $.ajax({
        url: "https://jsonplaceholder.typicode.com/todos",
        method: "GET",

        success: function(correct){
            correct.forEach(element => {
                let li = $("<li></li>");
                li.text(element.completed=true);
                $("ul").append(li);
            });
        },

        error: function(error){
            console.log("Bizim səhvimiz" + error);
            
        },
        
    });
});