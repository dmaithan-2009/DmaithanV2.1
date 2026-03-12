document.getElementById("form").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let message = document.getElementById("message").value;
let msg = document.getElementById("msg");

if(name === "" || message === ""){
msg.innerHTML = "يرجى تعبئة جميع الحقول";
msg.style.color = "red";
}
else{
msg.innerHTML = "تم إرسال الاستفسار بنجاح";
msg.style.color = "green";
}

});