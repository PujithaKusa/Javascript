//1.Printing 1 to 5 numbers using for loop
// for (let i=1;i<=5;i++){
//     console.log(i)
// }


//1.Printing 1 to 5 numbers using While loop
// let i=1;
// while(i<=5){
//     console.log(i)
//     i++;
// }


//1.Printing 1 to 5 numbers using dowhile loop
// let i=1;
// do{
//     console.log(i);
//     i++
// }while(i<=5)


//2.break with for loop
// for(i=1;i<=5;i++){
//     if(i==3){
//         break
//     }
//     console.log(i)
// }


//2.break with while loop
// let i=1;
// while(i<=5){
//     if(i==3){
//         break
//     }
//     console.log(i)
//     i++
// }


//2.break with dowhile loop
// let i=1;
// do{
//     i++
//     if(i==3){
//         break
//     }
//     console.log(i)
// }while(i<=5)


//2.continue with for loop
// for(let i=1;i<=5;i++){
//     if(i==3){
//         continue
//     }
//     console.log(i);
// }


//2.continue with while loop
// let i=1
// while(i<=5){
//     i++
//     if(i==3){
//         continue
//     }
// console.log(i)
// }


//2.continue with dowhile loop
// let i=1;
// do{
//     i++
//     if(i==3){
//         continue
//     }
//     console.log(i)
// }while(i<=5)


//3.array of 5 objects performing break using for loop
// let data=[
//     {name1:"Pujitha",loc:'PDPL'},
//     {name1:"Akshitha",loc:'PDPL'},
//     {name1:"Kavya",loc:'PDPL'},
//     {name1:"Rama",loc:'Banglore'},
//     {name1:"Thirupathi",loc:'HYD'}
// ]
// for (let i=0;i<=3;i++){
//     if(i==2){
//         break
//     }
//     console.log(i)
// }


//3.array of 5 objects performing continue using for loop
// let data=[
//     {name:"Pujitha",loc:'PDPL'},
//     {name:"Akshitha",loc:'Knr'},
//     {name:"Kavya",loc:'PDPL'},
//     {name:"Rama",loc:'Banglore'},
//     {name:"Thirupathi",loc:'HYD'}
// ];
// for (let i=0;i<data.length;i++){
//     if(data[i].loc=='PDPL'){
//         continue;
//     }
// console.log(data[i])
// }


//3.array of 5 objects performing break using for loop
// let data=[
//     {name:"Pujitha",loc:'PDPL'},
//     {name:"Akshitha",loc:'Knr'},
//     {name:"Kavya",loc:'PDPL'},
//     {name:"Rama",loc:'Banglore'},
//     {name:"Thirupathi",loc:'HYD'}
// ];
// for (let i=0;i<data.length;i++){
//     if(data[i].name=='Rama'){
//         break;
//     }
// console.log(data[i])
// }


//3.array of 5 objects performing continue using while loop
// let data=[
//     {name:"Pujitha",loc:'PDPL'},
//     {name:"Akshitha",loc:'Knr'},
//     {name:"Kavya",loc:'PDPL'},
//     {name:"Rama",loc:'Banglore'},
//     {name:"Thirupathi",loc:'HYD'}
// ];
// let i=0;
// while(i<data.length){
//     if(data[i].name==='Kavya'){
//         i++
//         continue;
//     }
// console.log(data[i].name)
// i++
// }


//3.array of 5 objects performing break using while loop
// let data=[
//     {name:"Pujitha",loc:'PDPL'},
//     {name:"Akshitha",loc:'Knr'},
//     {name:"Kavya",loc:'PDPL'},
//     {name:"Rama",loc:'Banglore'},
//     {name:"Thirupathi",loc:'HYD'}
// ];
// let i=0;
// while(i<data.length){
//     if(data[i].name==='Kavya'){
//         i++
//         break;
//     }
// console.log(data[i].name)
// i++
// }


//4.Taking input from user and printing 'u r dice value is 1' when value is 1 upto 6 numbers 
// let dicevalue=Number(prompt('Enter dice value upto 1 to 6:'))
// switch(dicevalue){
//     case 1:
//         console.log('u r dice value is 1');
//         break;
//     case 2:
//         console.log('u r dice value is 2');
//         break;
//     case 3:
//         console.log('u r dice value is 3');
//         break;
//     case 4:
//         console.log('u r dice value is 4');
//         break;
//     case 5:
//         console.log('u r dice value is 5');
//         break;
//     case 6:
//         console.log('u r dice value is 6');
//         break;
// }


//5.Even or odd
// let num=Number(prompt('Enter a number:'))
// if (num%2==0){
//     console.log('Even')
// }
// else {
//     console.log('Odd')
// }


//6.object with 6 key value pairs accessing only values using for loop
// let student={
//     name:'Pujitha',
//     age:22,
//     loc:'PDPL',
//     status:'Unemployed',
//     id:21,
//     phnum:1234567890
// }
// for (let i in student){
//     console.log(student[i])
// }


//6.for of loop on arrays and strings
// let data=[1,2,3,4,5,6]
// for (let i of data){
//     console.log(i)
// }


// let data='hello javascript'
// for (let i of data){
//     console.log(i)
// }