const number = [1 , 2, 3, 4, 5, 6, 7];

const double = number.map((item, index) => {
  console.log(item + " --> item"); //item do primeiro array
  console.log(index + " --> index");// nº do index daquele array
  return item * 2;
});

console.log(number);  // original
console.log(double);  // dobrado
