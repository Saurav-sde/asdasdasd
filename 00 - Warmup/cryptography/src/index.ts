

// array of bytes vs Uint8array
const bytes:number[] = [202,244,1,23]; // here every value takes 8bytes
console.log(bytes);
 
const bytes2:Uint8Array = new Uint8Array([0,255,127,128]); // here only 1 byte
console.log(bytes2);


// when i do this it didn't throw an error instead it change 255 to 44
let uint8Arr2:Uint8Array = new Uint8Array([0, 255, 127, 128]);
uint8Arr2[1] = 300;
console.log(uint8Arr2);
/*
Uint8Array never throws an error for overflow.
It wraps the value modulo 256 because it stores exactly 1 byte (8 bits).
300 % 256 = 44
So 300 becomes 44.
*/