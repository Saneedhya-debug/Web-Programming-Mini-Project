function showSpecial() {

    var specialItem = document.getElementById("specialItem");

    specialItem.innerHTML =
        " Today's Special: Cold Coffee + Chocolate Brownie = ₹250 ";

}


function submitForm(event) {

    event.preventDefault();


    var name = document.getElementById("name").value;

    var email = document.getElementById("email").value;

    var mobile = document.getElementById("mobile").value;

    var message = document.getElementById("message").value;


    if (name == "") {

        alert("Please enter your name.");

        return;

    }


    if (email == "") {

        alert("Please enter your email.");

        return;

    }


    if (mobile == "") {

        alert("Please enter your mobile number.");

        return;

    }


    if (message == "") {

        alert("Please enter your feedback.");

        return;

    }


    alert("Thank You " + name + " for your feedback!");

}