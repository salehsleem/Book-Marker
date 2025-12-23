// let nameBook = document.querySelector("#bookName");
// let siteName = document.querySelector("#siteName");

// let updateBook;
// let allBooks ;

// if (localStorage.getItem("books")== null) {
//     allBooks=[];
// }
// else {
//     allBooks = JSON.parse(localStorage.getItem("books"));
//     displayAllBooks()
// }

// document.querySelector("#addBook").addEventListener("click",function(){
//    if (validateRegexName() && validateRegexSite() == true) {
//     if (document.querySelector("#addBook").innerHTML == "submit"== true) {
//         let book = {
//             name:nameBook.value,
//             site:siteName.value
//         } 
//         allBooks.push(book);
//     }
//     else {
//         let bookUpdate = {
//             name:nameBook.value,
//             site:siteName.value
//         }
//         allBooks.splice(updateBook , 1 ,bookUpdate );
//         $("#addBook").html("submit")
//     }
//     localStorage.setItem("books"  ,JSON.stringify(allBooks))
//     displayAllBooks();
//     clear()
//    }
//    else {
//     alert("error")
//    }
// });

// function displayAllBooks() {
//     let table = "";
//     for (let i = 0; i < allBooks.length; i++) {
//         table += ` <tr>
//                     <td>${allBooks[i].name}</td>
//                     <td >
//                         <a href="${allBooks[i].siteName}" target="_blank">
//                             <button class="btn btn-primary">visit</button>
//                         </a>
//                     </td>
//                     <td >
//                         <button onclick="updateText(${i})"  class="btn btn-warning">update</button>
//                     </td>
//                     <td > 
//                         <button onclick="deleteText(${i})" class="btn btn-danger">delete</button>
//                     </td>
//                 </tr>`
//     }
//     $("#tableData").html(table);
// }

// function clear() {
//     nameBook.value="";
//     siteName.value="";
// }

// function deleteText(index) {
//     allBooks.splice(index , 1 );
//     localStorage.setItem("books" , JSON.stringify(allBooks))
//     displayAllBooks()
// }

// function updateText(index) {
//     updateBook = index;
//     nameBook.value= allBooks[index].name;
//     siteName.value=allBooks[index].site;
//     $("#addBook").html("update");
// }


// function searchBook(term){
//     console.log(term);
    
//     let searchedBooks ='';
//     for (let i=0; i<allBooks.length; i++) {
//         if (allBooks[i].name.toLowerCase().includes(term.toLowerCase()) == true) {
//             searchedBooks += ` <tr>
//                     <td>${allBooks[i].name}</td>
//                     <td >
//                         <a href="${allBooks[i].siteName}" target="_blank">
//                             <button class="btn btn-primary">visit</button>
//                         </a>
//                     </td>
//                     <td >
//                         <button onclick="updateText(${i})"  class="btn btn-warning">update</button>
//                     </td>
//                     <td > 
//                         <button onclick="deleteText(${i})" class="btn btn-danger">delete</button>
//                     </td>
//                 </tr>`
//         }     
//     }
//     $("#tableData").html(searchedBooks);

    
// }


// function validateRegexName() {
//     let regexName = /^[a-zA-Z]+$/;
//     return regexName.test(nameBook.value );
// }

// function validateRegexSite() {
//     let regexSite = /^(www|https)\.[a-zA-Z0-9]+\.[a-zA-Z]{3}$/;
//     return regexSite.test(siteName.value);
// }

// nameBook.addEventListener("keyup" , function(){
//     if (validateRegexName() && validateRegexSite()) {
//         document.getElementById("addBook").removeAttribute("disabled");
//     }
//     else{
//         document.getElementById("addBook").disabled ="true";
//     }
// })
// siteName.addEventListener("keyup" , function(){
//     if (validateRegexName() && validateRegexSite()) {
//         document.getElementById("addBook").removeAttribute("disabled");
//     }
//     else{
//         document.getElementById("addBook").disabled ="true";
//     }
// })





let bookName = document.getElementById("bookName");
let bookSite = document.getElementById("siteName");
let submitBtn = document.getElementById("addBook");
let searchId = document.getElementById("searchBook");
let tableData = document.getElementById("tableData")

let oldBook;
let allBooks;
if (localStorage.getItem("books") == null) {
    allBooks =[];
}
else {
    allBooks = JSON.parse(localStorage.getItem("books"));
    displayTable();
}
function addBook() {
    if (valRegName() && valRegSite()) {
        if (submitBtn.innerHTML == "submit" == true) {
            let book = {
                name : bookName.value,
                site : bookSite.value
            }
            allBooks.push(book);
        }
        else {
            let updateBook = {
                name :bookName.value,
                site: bookSite.value
            }
            allBooks.splice(oldBook , 1 , updateBook);
            submitBtn.innerHTML = "submit"
        }
        localStorage.setItem("books" , JSON.stringify(allBooks))
        displayTable();
        clear();
    }
    else {
        alert("error")
    }
}
submitBtn.addEventListener("click" , addBook)

function displayTable() {
    let table = ""
    for (let i = 0; i < allBooks.length; i++) {
        table += `
        <tr>
                    <td>${allBooks[i].name}</td>
                    <td >
                        <a href="${allBooks[i].site}" target="_blank">
                            <button class="btn btn-primary">visit</button>
                        </a>
                    </td>
                    <td >
                        <button onclick="updateText(${i})" class="btn btn-warning">update</button>
                    </td>
                    <td > 
                        <button onclick="deleteText(${i})" class="btn btn-danger">delete</button>
                    </td>
                </tr>`
        
    }
    tableData.innerHTML = table;
}

function clear(){
    bookName.value="";
    bookSite.value =""
}

function deleteText(index) {
    
    allBooks.splice(index , 1);
    localStorage.setItem("books" , JSON.stringify(allBooks));
    displayTable();
}

function updateText(index) {
    oldBook = index;
    bookName.value = allBooks[index].name;
    bookSite.value =allBooks[index].site;
    submitBtn.innerHTML = "update";
}

function search(value) {
    let searchedBook = "";
    for (let i = 0; i < allBooks.length; i++) {
        if (allBooks[i].name.toLowerCase().includes(value.toLowerCase())) {
            searchedBook += `
        <tr>
                    <td>${allBooks[i].name}</td>
                    <td >
                        <a href="${allBooks[i].site}" target="_blank">
                            <button class="btn btn-primary">visit</button>
                        </a>
                    </td>
                    <td >
                        <button onclick="updateText(${i})" class="btn btn-warning">update</button>
                    </td>
                    <td > 
                        <button onclick="deleteText(${i})" class="btn btn-danger">delete</button>
                    </td>
                </tr>`
        }
        
    }
    tableData.innerHTML = searchedBook;
}

function valRegName() {
    let regName =/^[a-zA-Z]+$/;
    return regName.test(bookName.value); 
}

function valRegSite() {
    let regSite = /^(www|https)\.[a-zA-Z0-9]+\.[a-zA-Z]{3}$/;
    return regSite.test(bookSite.value)
}

bookName.addEventListener("keyup" , function(){
    if (valRegName() && valRegSite()) {
        submitBtn.removeAttribute("disabled")
    }
    else {
        submitBtn.disabled = "true";
    }
})
bookSite.addEventListener("keyup" , function(){
    if (valRegName() && valRegSite()) {
        submitBtn.removeAttribute("disabled")
    }
    else {
        submitBtn.disabled = "true";
    }
})