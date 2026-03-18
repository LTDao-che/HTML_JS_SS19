let contacts = [];

let ContactEmail = document.getElementById("contact-email");
let ContacttName = document.getElementById("contact-name");
let ContactNumber = document.getElementById("contact-phone");
let contactTable = document.getElementById("ontact-tbody");

function deleteContact(index){

    let confirmDeleted = confirm("Bạn có chắc chắn muốn xóa sản phẩm này?");
    if(confirmDeleted){
        contacts.splice(index, 1);
        alert("Xóa sản phẩm thành công!");
    }
}
function editContact(index){

    document.querySelector(".btn-add").textContent = "Cập nhật";

    document.querySelector(".btn-add").textContent = "Thêm";
}