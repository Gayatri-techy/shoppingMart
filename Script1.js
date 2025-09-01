const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const filter = document.getElementById("filter");
const itemList = document.getElementById("item-list");
const clearButton = document.getElementById("clear");
const addButton = itemForm.querySelector("button");
const emptyMessage = document.getElementById("empty-message");

let isEditMode = false;

function displayItem() {
  const itemFromStorage = getItemFromStorage();
  itemFromStorage.forEach((item) => addItemToDom(item));
  CheckUI();
}

function addItem(eve) {
  eve.preventDefault();
  const newItem = itemInput.value;
  if (itemInput.value === "") {
    alert("Enter Items..");
    return;
  }
  // check for edit mode
  if (isEditMode) {
    const itemToEdit = itemList.querySelector(".edit-mode");
    removeItemFromStorage(itemToEdit.textContent);
    itemToEdit.classList.remove("edit-mode");
    itemToEdit.remove();
    isEditMode = false;
  } else {
    if (existingItem(newItem)) {
      alert("Item is already in your cart");
      return;
    }
  }
  // Creating item to the DOM elt
  addItemToDom(newItem);
  // Add item to the local storage
  addItemToStorage(newItem);
  CheckUI();
  itemInput.value = "";
}

function addItemToDom(newItem) {
  const lists = document.createElement("li");
  lists.appendChild(document.createTextNode(newItem));
  // console.log(lists);
  const btn = createButton("remove-item btn-link text-red");
  // console.log(btn);
  lists.appendChild(btn);
  itemList.appendChild(lists);
}

function addItemToStorage(storageValue) {
  const itemFromStorage = getItemFromStorage();
  // Add new item to the array
  itemFromStorage.push(storageValue);
  // convert to json string and set to the local storage
  localStorage.setItem("items", JSON.stringify(itemFromStorage));
}

function getItemFromStorage() {
  let itemFromStorage;
  if (localStorage.getItem("items") === null) {
    itemFromStorage = [];
  } else {
    itemFromStorage = JSON.parse(localStorage.getItem("items"));
  }
  return itemFromStorage;
}

function createButton(b) {
  const btn = document.createElement("button");
  btn.className = b;
  const icon = createIcon("fa-solid fa-xmark");
  btn.appendChild(icon);
  return btn;
}

function createIcon(ic) {
  const icon = document.createElement("i");
  icon.className = ic;
  return icon;
}

function onclickItem(clicking) {
  if (clicking.target.parentElement.classList.contains("remove-item")) {
    removeItem(clicking.target.parentElement.parentElement);
  } else {
    setItemToEdit(clicking.target);
  }
}

function existingItem(item) {
  const itemFromStorage = getItemFromStorage();
  return itemFromStorage.includes(item);
}

function removeItem(itemRemove) {
  if (confirm("Remove this item from your cart permanently?")) {
    itemRemove.remove();
    removeItemFromStorage(itemRemove.textContent);
  }
  CheckUI();
}

function setItemToEdit(item) {
  isEditMode = true;
  itemList
    .querySelectorAll("li")
    .forEach((i) => i.classList.remove("edit-mode"));
  item.classList.add("edit-mode");
  addButton.innerHTML = '<i class = "fa-solid fa-pen"></i>';
  addButton.style.backgroundColor = "white";
  addButton.style.color = "black";
  itemInput.value = item.textContent;
}

function removeItemFromStorage(item) {
  const itemFromStorage = getItemFromStorage();
  // Remove the filter out Item
  const a = itemFromStorage.filter((i) => i !== item);
  // Reset the local storage
  localStorage.setItem("items", JSON.stringify(a));
}

function CheckUI() {
  itemInput.value = "";
  const item = itemList.querySelectorAll("li");
  if (item.length === 0) {
    // filter.style.display = "none";
    filter.parentElement.style.display = "none";
    clearButton.style.display = "none";
    emptyMessage.style.display = "block";
  } else {
    // filter.style.display = "block";
    filter.parentElement.style.display = "flex";
    clearButton.style.display = "block";
    emptyMessage.style.display = "none";
  }
  addButton.innerHTML = '<i class="fa-solid fa-plus"></i>';
  addButton.style.backgroundColor = "#3d3b3b";
  addButton.style.color = "white";
  isEditMode = false;
}

function filterItems(filtering) {
  const item = itemList.querySelectorAll("li");
  const text = filtering.target.value.toLowerCase();
  item.forEach((s) => {
    const listsContent = s.textContent.toLowerCase();
    if (listsContent.indexOf(text) != -1) {
      s.style.display = "flex";
    } else {
      s.style.display = "none";
    }
  });
}

function clearAll(clr) {
  // console.log('hii');
  // itemList.innerHTML = '';
  if (confirm("Are you want to delete all items?")) {
    while (itemList.firstChild) {
      itemList.removeChild(itemList.firstChild);
      localStorage.clear();
    }
  }
  CheckUI();
}

function initial() {
  itemForm.addEventListener("submit", addItem);
  itemList.addEventListener("click", onclickItem);
  clearButton.addEventListener("click", clearAll);
  filter.addEventListener("input", filterItems);
  document.addEventListener("DOMContentLoaded", displayItem);
  CheckUI();
}
initial();
