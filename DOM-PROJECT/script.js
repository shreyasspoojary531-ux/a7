var form = document.querySelector("form");
var users = JSON.parse(localStorage.getItem("users")) || [];
var signup = document.querySelector(".toggle");
var text = document.querySelector(".h");
var loginbtn = document.querySelector(".loginbtn");
var input1 = document.querySelector(".in");
var input2 = document.querySelector(".inn");
var dashboard = document.getElementById('dashboard');
var btnAdd = document.querySelector('.btn-add');
var modal = document.getElementById('transactionModal');
var saveBtn = document.getElementById('saveTxn');
var transactions = JSON.parse(localStorage.getItem('transactions')) || [];
var currentUser = localStorage.getItem('currentUser') || null;

form.addEventListener('submit', function(e){
  e.preventDefault();
  handleAuth();
});

signup.addEventListener('click', function(){
  if (text.textContent == 'SIGN UP'){
    text.textContent = 'LOGIN';
    signup.textContent = 'Sign Up';
    loginbtn.textContent = 'LOGIN';
  } else {
    text.textContent = 'SIGN UP';
    signup.textContent = 'Login';
    loginbtn.textContent = 'SIGN UP';
  }
});

function handleAuth(){
  if (text.textContent == 'SIGN UP'){
    // sign up
    users.push({username: input1.value, password: input2.value});
    localStorage.setItem('users', JSON.stringify(users));
    input1.value = '';
    input2.value = '';
    alert('Sign up successful');
  } else {
    // login
    var found = null;
    for (var i=0;i<users.length;i++){
      if (users[i].username == input1.value && users[i].password == input2.value){
        found = users[i];
        break;
      }
    }
    if (found){
      alert('Login successful');
      localStorage.setItem('currentUser', found.username);
      currentUser = found.username;
      showDashboard();
    } else {
      alert('Invalid username or password');
      input1.value = '';
      input2.value = '';
    }
  }
}

function showDashboard(){
  form.style.display = 'none';
  dashboard.style.display = 'flex';
  renderTransactions();
}

function toggleModal(){
  if (modal.classList.contains('active')){
    modal.classList.remove('active');
  } else {
    modal.classList.add('active');
  }
}

function saveTransaction(){
  var type = document.getElementById('type').value;
  var where = document.getElementById('whereUsed').value;
  var desc = document.getElementById('desc').value;
  var amount = parseFloat(document.getElementById('amount').value) || 0;
  var date = document.getElementById('date').value || '';
  if (!desc){ alert('Enter description'); return; }
  if (!amount){ alert('Enter amount'); return; }
  var txn = {type: type, where: where, desc: desc, amount: amount, date: date};
  transactions.push(txn);
  localStorage.setItem('transactions', JSON.stringify(transactions));
  document.getElementById('desc').value = '';
  document.getElementById('amount').value = '';
  document.getElementById('date').value = '';
  toggleModal();
  renderTransactions();
}

function renderTransactions(){
  var list = document.getElementById('transactionsList');
  list.innerHTML = '';
  var income = 0, expense = 0, balance = 0;
  for (var i=0;i<transactions.length;i++){
    var t = transactions[i];
    var li = document.createElement('li');
    li.style.listStyle = 'none';
    li.style.margin = '8px 0';
    li.innerHTML = t.date + ' - ' + t.desc + ' ('+ t.where +') - ' + (t.type=='income'?'+':'-') + '$' + t.amount;
    list.appendChild(li);
    if (t.type == 'income') { income += t.amount; balance += t.amount; } else { expense += t.amount; balance -= t.amount; }
  }
  var kp = document.querySelector('.kpi-grid');
  kp.children[0].innerHTML = 'Current Balance <br><strong>$' + balance.toFixed(2) + '</strong>';
  kp.children[1].innerHTML = 'Total Income <br><strong>$' + income.toFixed(2) + '</strong>';
  kp.children[2].innerHTML = 'Total Expense <br><strong>$' + expense.toFixed(2) + '</strong>';
  kp.children[3].innerHTML = 'Total Transactions <br><strong>' + transactions.length + '</strong>';
}

// hook buttons
btnAdd.addEventListener('click', function(){ toggleModal(); });
saveBtn.addEventListener('click', function(){ saveTransaction(); });

var logout = document.querySelector('.logout-btn');
logout.addEventListener('click', function(){
  localStorage.removeItem('currentUser');
  currentUser = null;
  dashboard.style.display = 'none';
  form.style.display = 'block';
});

var darkToggle = document.getElementById('darkToggle');
if (localStorage.getItem('darkMode') == 'true'){
  document.body.classList.add('dark');
  darkToggle.checked = true;
}
darkToggle.addEventListener('change', function(){
  if (darkToggle.checked){
    document.body.classList.add('dark');
    localStorage.setItem('darkMode','true');
  } else {
    document.body.classList.remove('dark');
    localStorage.setItem('darkMode','false');
  }
});

var reset = document.querySelector('.btn-reset');
reset.addEventListener('click', function(){
  if (confirm('Erase all stored data?')){
    localStorage.removeItem('transactions');
    localStorage.removeItem('users');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('darkMode');
    location.reload();
  }
});

// on load show dashboard if logged in
if (localStorage.getItem('currentUser')){
  showDashboard();
}
