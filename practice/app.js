// alert('Hello World'); //ウィンドウの表示
// console.log('Hello World');


let text = 'Java Scriptの練習';
console.log(text); //変数の中身を出力


text = 'JavaScriptをマスターした';
console.log(text);


const constant = 'これは定数です';


let single = 'ストリング型です';
console.log(single);


let name = 'ジョニー';
let greet = '私は' + name + 'です。';
console.log(greet);


let template = 'これはストリング型';
let templateText = `これが${template}です。
改行もできます。`;
console.log(templateText);


let num = 10;  //これはナンバー型です。
console.log(num);


let numTen = 10;
let strTen = '10';
console.log(numTen, strTen);


let minus = -10;
let decimal = 1.1;
console.log(minus,decimal);


let num1 = 25;
let num2 =2;
console.log(num1/num2); 


let number = 5;
number += 3;
console.log(number);


let number1 = 4;
number1 *= 2;
console.log(number1);


let increment = 0;
console.log(increment);
increment++;
console.log(increment);



let bignum = 25;
let smallnum = 2;
console.log(bignum ** smallnum);



let names = ['John', 'Bob', 'Emma'];  
console.log(names);
console.log(names[0]);
console.log(names.length);


let emptyNames = [];

emptyNames[0] = 'John';
emptyNames[1] = 'Bob';
emptyNames[2] = 'Emma';
console.log(emptyNames, emptyNames.length);
console.log(emptyNames[0]);


let john = {
  name : 'John',
  age : 26,
  bloodtype : 'A',
  favorite : 'card',
};
console.log(john.bloodtype);
console.log(john.favorite);


let Andy = {};
Andy.name = 'Andy';
Andy.age = 26;
Andy.bloodtype = 'A';
Andy.favorite = 'card';

console.log(Andy.age);

//配列
let fruits = ['apple', 'orange', 'grape'];
console.log(fruits[1]);

//オブジェクト
let orange = {
  color: 'orange',
  shape : 'circle',
  taste : 'wonderful'
};
console.log(orange.shape);

let vehicles = [
  {name: 'car', color: 'red', speed:'normal'},
  {name: 'train', color: 'green', speed:'fast'},
  {name: 'airplane', color: 'red', speed:'faster'},
];
console.log(vehicles[0].color);
console.log(typeof vehicles) //データ型の種類を取得




//関数

function getArea() {
  let radius = 2;
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}

getArea();



//引数
function getArea1(radius) {
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}


getArea1(10);
getArea1(7);


//返り値
function getArea2(radius) {
  let circle = radius * radius * 3.14;
  return circle;

  console.log('ここはreturnよりも後ろの処理です。'); //ここの処理は動かない
}

console.log('円の面積は' +  getArea2(3) + 'です。');
console.log('この面積はなんと' + getArea2(6) + 'です。');


//早期リターン
function devide(x,y) {
  if (y === 0) {
    return;
  }
  return x/y;
}

console.log(devide(2,2));



//コールバック関数
function doFunc(callback) {
  console.log('doFuncが実行されました。');
  callback();
}

// doFunc(function() {
//   console.log('コールバック関数が実行されました。');
// })

function output() {
  console.log('コールバック関数が実行されました。');
}

doFunc(output);


//メソッド
let Jemmy = {
  name : 'Jemmy',
  age : '23',
  favorite : 'card',
  sing : function(){console.log('LALALALA');
 }
};

Jemmy.sing();


let round = Math.round(2.86); //四捨五入
console.log(round);

let ceil = Math.ceil(2.86); //  切り上げ
console.log(ceil);

let floor = Math.floor(2.86);  //切り下げ
console.log(floor);

let random = Math.random();  // 乱数の生成
console.log(random);  



//グローバル変数
let userage = 0;
myFunc();

function myFunc() {
  userage = 27;
  console.log(userage);
}

console.log(userage);


//if文
if (true) {
  console.log('trueです');
}
console.log('処理終了');


if(false) {
  console.log('trueです');
}
console.log('処理終了');


//比較演算子
let tall = 185;
if(tall >= 180) {
  console.log('高身長です。');
}

let val = 26;
console.log(val >= 20);
console.log(val === '26'); //値だけでなく型も一致しているか
console.log(val == '26');
console.log('hello' === 'world');


//else if文
let signal = 'red';
if (signal === 'red') {
  console.log('赤信号です。止まりましょう');
} else if (signal === 'blue') {
  console.log('青信号です。進みましょう');
} else if (signal === 'yellow') {
  console.log('黄色信号です。空気を読みましょう');
}

let myAge = 60;
if (myAge >= 35) {
  console.log('健康診断でバリウムを飲みます');
} else if (myAge >= 20) {
  console.log('お酒が飲めます');
} else if (myAge >= 18) {
  console.log('選挙権があります。');
}


//else文
let myage =12;
if (myage >= 35) {
  console.log('健康診断でバリウムを飲みます。');
} else if (myage >=20) {
  console.log('お酒が飲めます。');
} else if (myage >= 18) {
  console.log('選挙権があります。');
} else {
  console.log('子供です。');
}


//論理演算子
let loto = 8;

if (loto === 7 || loto === 8) {
  console.log('当たり');
} else {
  console.log('ハズレ');
}


let numval = 8;
let strVal = 'text'

console.log(numval === 7 || strVal === 'text');



let userA = '到着';
let userB = '不在';

if (userA === '到着' && userB === '到着') {
  console.log('全員揃ったので出発します。');
} else {
  console.log('揃っていないので、出発できません。');
}

console.log(userA === '到着' && userB === '到着');


//三項演算子
let errMsg = '';

errMsg === '' ? console.log('エラーなし') : console.log('エラーあり');


//例２
let number2 = 1;

let textline = number2 % 2 === 0 ? '偶数です' : '奇数です';
console.log(textline);

if(1) {
  console.log('hoge');
}

if(0) {
  console.log('piyo');
}



//for文
for (let i = 0; i < 10; i++) {
  console.log(i + '回目のコンソール');
}


let numbers = [1,2,3,4,5,6,7,8,9,10];
let sum =0;

for (let i = 0; i< numbers.length; i++) {
  sum += numbers[i];
}

console.log(sum);





