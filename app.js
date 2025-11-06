var firebaseConfig = {
  apiKey: "AIzaSyDS0q8bj1MOlF6jnkDcqfUQW3o6d0kQT4k",
  authDomain: "rshtodoapp.firebaseapp.com",
  databaseURL: "https://rshtodoapp-default-rtdb.firebaseio.com",
  projectId: "rshtodoapp",
  storageBucket: "rshtodoapp.firebasestorage.app",
  messagingSenderId: "16288135417",
  appId: "1:16288135417:web:b70f6ccbd6b4a023b2ca28"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var db = firebase.database();
console.log(db);

var input = document.getElementById("todoInput");
console.log(input.value);
obj = [];

function addTodo() {
  if (input.value.trim() !== "") {
    var liELement = document.createElement("li");
    var liText = document.createTextNode(input.value);
    var ulELement = document.getElementById("textlist");

    var delBtnElement = document.createElement("button");
    var delBtnText = document.createTextNode("Delete");

    delBtnElement.appendChild(delBtnText);

    delBtnElement.setAttribute("onclick", "deleteSingleItem(this)");
  
    var editBtnElement = document.createElement("button");

    var editBtnText = document.createTextNode("Edit");

    editBtnElement.appendChild(editBtnText);

    editBtnElement.setAttribute("onclick", "editSingleItem(this)");

    liELement.appendChild(liText);

    liELement.appendChild(delBtnElement);

    liELement.appendChild(editBtnElement);

    ulELement.appendChild(liELement)+"<br>";

    // alert(input.value)
    obj.push(input.value);
    firebase.database().ref("List").remove();
    firebase.database().ref("List").push(obj);

    input.value = "";
  } else {
    alert("Required fields are missings");
  }
}

function deleteAll() {
  var ulElement = document.getElementById("textlist");

  firebase.database().ref("List").remove();

  ulElement.innerHTML = "";
}

function deleteSingleItem(row) {
  row.parentNode.remove();
    obj.pop()
    firebase.database().ref("List").remove();
    firebase.database().ref("List").push(obj);
}

function editSingleItem(row) {
  var updatedValue = prompt("ENter updated value");

  row.parentNode.firstChild.nodeValue = updatedValue;
    obj.pop()
    obj.push(updatedValue);
    firebase.database().ref("List").remove();
    firebase.database().ref("List").push(obj);
}
