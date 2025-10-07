// Bài 1:
let number = [ "c","s","c","2","6","1" ];
mangDaoNguoc = number.reverse();
let nhapMang = mangDaoNguoc.join("");
console.log (nhapMang);

//Bài 2:
let mixArray = ["1", "a", "2", "b", "3", "c ","4", "d", "5", "6", "7", "dhn", "89", "95"];
for (let index in mixArray){
    let element = mixArray[index];
    if (typeof element === 'string'&& !isNaN(element)){
       console.log (`Các ký tự số trong mảng là : ${element}`);
   }}


 //Bài 3: 
 let chuoiKyTu = ("Xin chào các bạn, mình tên là Linh");
 console.log (chuoiKyTu.length);

//Bài 4:
let chuoi1 = prompt ("Mời bạn nhập vào chuỗi thứ nhất");
let chuoi2 = prompt ("Mời bạn nhập vào chuỗi thứ hai");
if (chuoi1 === chuoi2 ){console.log ("Hai chuỗi bạn vừa nhập vào, hoàn toàn giống nhau");}
else {console.log ("Hai chuỗi bạn vừa nhập vào là khác nhau");}

//Bài 5:
let mang = prompt ("Mời bạn nhập vào một chuỗi số âm và số dương tùy ý");

console.log (mang.replace(/-/ g, /_/));
