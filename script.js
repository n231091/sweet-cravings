const cartbtn=document.getElementbyid("cartbtn")
const themebtn=document.getElementbyid("themebtn")
const cartcount=document.getElementbyid("cartcount")
let count=0;
cartbtn.addEventlistener("click",function(){
    alert("your cart has" + count + "items.");
});
themebtn.addEventlistener("click",function(){
    document.body.classlist.toggle("dark-mode");
    if( document.body.classlist.contains("dark-mode")){
        themebtn.textcontent="🌞";
    }else{
        themebtn.textcontent="🌙";
    }
});
