
function getAndUpdate(){
    console.log("Updating List...");
    tit = document.getElementById("title").value;
    desc = document.getElementById("description").value;

    if (localStorage.getItem('itemJson') == null) {
        itemJsonArray = [];
        itemJsonArray.push([tit, desc]);
        localStorage.setItem('itemJson', JSON.stringify(itemJsonArray));
    }
    else {
        itemJsonArrayStr = localStorage.getItem('itemJson');
        itemJsonArray = JSON.parse(itemJsonArrayStr);
        itemJsonArray.push([tit, desc]);
        localStorage.setItem('itemJson', JSON.stringify(itemJsonArray));
    }
    update();
}

function update(){

    if (localStorage.getItem('itemJson') == null) {
        itemJsonArray = [];
        localStorage.setItem('itemJson', JSON.stringify(itemJsonArray));
    }
    else {
        itemJsonArrayStr = localStorage.getItem('itemJson');
        itemJsonArray = JSON.parse(itemJsonArrayStr);
    }

    tableBody = document.getElementById("tableBody");
    let str = "";
    itemJsonArray.forEach((element, index) => {
        str += `
            <tr>
            <th scope="row">${index + 1}</th>
            <td>${element[0]}</td>
            <td>${element[1]}</td>
            <td><button class="btn btn-primary btn-sm" onclick="deleted(${index})">Delete</button></td>
            </tr>
        `
    });

    tableBody.innerHTML = str;
}

let add = document.getElementById("add");
add.addEventListener("click",getAndUpdate);
update();

function deleted(itemindex){
    console.log("Delete", itemindex);
    itemJsonArrayStr = localStorage.getItem('itemJson');
    itemJsonArray = JSON.parse(itemJsonArrayStr);

    itemJsonArray.splice(itemindex, 1);
    localStorage.setItem('itemJson', JSON.stringify(itemJsonArray));
    update();
}