let form = document.getElementById("form");
let errEmail = document.getElementById("errorEmail");
let errPass = document.getElementById("errorPass");
let errComfirm = document.getElementById("errorComfirm");

let accList = [];

function validateData(form) {
  let emailData = form.email.value;
  let passwData = form.password.value;
  let confirmPass = form.confirm.value;
  let check = true;
  if (emailData === "") {
    check = false;
    errEmail.innerText = "Email không hợp lệ";
  } else if (passwData !== confirmPass) {
    check = false;
    errPass.innerText = "kiểm tra lại mật khẩu";
  } else {
    check = true;
  }
  return check;
}
form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (validateData(form)) {
    let newAcc = {
      id: Math.floor(Math.random() * 1000),
      email: form.email.value,
      pass: form.password.value,
    };
    accList.push(newAcc);
    localStorage.setItem("accList", JSON.stringify(newAcc));
  }
});
