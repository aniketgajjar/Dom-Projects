var arr = [{
    dp: "https://images.unsplash.com/photo-1665574435997-b0d77cede9ae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687", story: "https://images.unsplash.com/photo-1626862647712-a38156ab0488?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
    },
    {dp: "https://images.unsplash.com/photo-1658292905905-71d6d5f2ce97?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687", story: "https://plus.unsplash.com/premium_photo-1696408291154-bc4f4c890ad5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"

    },
    {dp: "https://images.unsplash.com/photo-1649503116494-b07b8f561c21?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=751", story: "https://plus.unsplash.com/premium_photo-1698371217572-042053539662?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"

    },
    {dp: "https://images.unsplash.com/photo-1622860686767-032799edeb1d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687", story: "https://plus.unsplash.com/premium_photo-1751376886566-4bf9849b118a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"

    },
    {dp: "https://plus.unsplash.com/premium_photo-1672790905850-40fc5aa3efc5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687", story: "https://images.unsplash.com/photo-1566380621208-1c1fb4ce7e78?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735 "

    }, 
    {dp: "https://plus.unsplash.com/premium_photo-1665461700745-184d36275b0b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764", story: "https://images.unsplash.com/flagged/photo-1581390476309-53d67f8a918a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"

    }
];

var storiyan = document.querySelector("#storiyan");
var clutter = '';
arr.forEach(function(elem,idx){
    clutter += `<div class="story">
                <img id = "${idx}" src="${elem.dp}" alt="">
            </div>`;
});
document.querySelector("#storiyan").innerHTML = clutter;
storiyan.addEventListener("click", function(dets) {
    document.querySelector("#full-screen").style.display = "block";
    document.querySelector("#full-screen").style.backgroundImage = `url(${arr[dets.target.id].story}`

    setTimeout(function() {
        document.querySelector("#full-screen").style.display = "none";
    }, 2000);
});