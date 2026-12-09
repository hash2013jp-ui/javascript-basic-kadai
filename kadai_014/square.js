const square = (data) => {
  return data * data;
}

const num = Math.floor(Math.random() *5)+1;
console.log(num + "の二乗は" + square(num) );

