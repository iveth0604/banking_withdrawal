let balance = 20;

function withdrawal() {
    let withdrawalAmount = Number(document.getElementById("withdrawalAmount").value);
    document.getElementById("balance").value = balance;


    if (balance <= 0 || withdrawalAmount > balance){
        document.getElementById("withdrawal").textContent = "the action could not be completed"
    }else{
        balance -= withdrawalAmount;

        document.getElementById("withdrawal").textContent = "Your withdrawal was successful $"+ withdrawalAmount;

        document.getElementById("balance").value = balance;
    }
}