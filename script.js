// do {
//     var a = +prompt("Entere a number");
//     if (isNaN(a) || a > 1) {
        
//     }
// } while (isNaN(a) || a > 1) ;
do {
  var factor = +prompt("Enter a number");
  if (factor <= 1) {
    alert("Enter a number again");
  }
} while (isNaN(factor) || factor <= 1);

var answer = 0;

for (var i = 2; i < factor; i = i + 2) {
  answer = answer + i;
  console.log(answer);
}