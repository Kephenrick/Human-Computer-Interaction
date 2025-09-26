var error = document.getElementById("error-line")

errorline.innerHTML = ""

function validation(e){
    e.preventDefault

    var firstName = document.getElementById('firstnameform').value
    var lastName = document.getElementById('lasttnameform').value
    var email = document.getElementById('emailform').value
    var number = document.getElementById('phonenumberform').value
    var reason = document.getElementById('reasonform').value

    var hasSymbol = false
    var hasNumber = false

    for (let i = 0; i < email.length; i++){
        if (email[i] == '@'){
            hasSymbol = true
        }
    }

    for (let i = 0; i < number.length; i++){
        if (number[i] >= '0' && number[i] <= '9'){
            hasNumber = true
        }

        if (!(number[i] >= '0' && number[i] <= '9')){
            hasNumber = false
        }
    }

    if (firstName == "" || lastName == "" || email == "" || number == "" || reason == ""){
        if (firstName == ""){
            errorline.innerHTML = "first name is empty"
        } else if (firstName.length > 50){
            errorline.innerHTML = "is your name really that long????"
        }

        else if (lastName == ""){
            errorline.innerHTML = "last name is empty"
        } else if (lastName.length > 50){
            errorline.innerHTML = "is your name really that long????"
        }

        else if (email == ""){
            errorline.innerHTML = "email is empty"
        } else if (hasSymbol = false){
            errorline.innerHTML = "you didn't do it right"
        }

        else if (number == ""){
            errorline.innerHTML = "number is empty"
        } else if (hasNumber = false){
            errorline.innerHTML = "you didn't do it right"
        }

        else if (reason == ""){
            errorline.innerHTML = "no reason?"
        }

        else{
            errorline.innerHTML = ""
            alert("Form has been submitted!")
        }
    }
}