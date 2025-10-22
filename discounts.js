
let originalPrice = document.getElementById("original").value;
let discountNum = document.getElementById("dis").value;
let Butn = document.getElementById("btn");
let h = document.getElementById("result");

originalPrice = Number(originalPrice);
discountNum = Number(discountNum);


function findDis (originalPrice,discountNum) {

    function findDisAmount(price , discountPer) {
          
        return price*discountPer ;
    }
     let dis = findDisAmount(originalPrice,discountNum/100);
     let final = originalPrice - dis; 
     final = Number(final);
     h.textContent = final;
    return final;

   
}


Butn.onclick = findDis(originalPrice,discountNum);

