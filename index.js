let totel = 0;
let monthValue = 350;
let numberOfmonth = +prompt("Enter number of months");
totel = numberOfmonth * monthValue;
document.writeln(numberOfmonth +" X " + monthValue + " = " + totel );
if (numberOfmonth >= 6) {
  if (numberOfmonth >= 12) {
    let discount15 = (totel * 15) / 100;
    document.writeln("discount Value = " + discount15)
    totel = totel - discount15;
  }else{
    let discount10 = (totel * 10) / 100;
    totel = totel - discount10;
    document.writeln("discount value = " + discount10);
  }
}
let addP = confirm("do you need personal trinner ?");
let ptValue = 200 ;
if(addP == true){
    totel = totel + ptValue ;
    document.writeln("personal trinner = " + ptValue);
}
let vat = totel * 14/100 ;
document.writeln("Vat = " + vat);
totel = totel + vat ;
document.writeln("totel = " + totel);
