import bs58 from 'bs58';

// Bytes to ASCII
function bytesToAscii(byteArray: number[]) {
    return byteArray.map(byte => String.fromCharCode(byte)).join('');
}
const bytes = [72,101,108,108,111]; // "Hello"
const asciiString = bytesToAscii(bytes);
console.log(asciiString);

// ASCII to bytes
function asciiToBytes(asciiString:string) :number[] {
    const byteArray:number[] = [];
    for(let i=0;i<asciiString.length;i++) {
        byteArray.push(asciiString.charCodeAt(i));
    }
    return byteArray;
}
const ascii = "Hello";
const byteArray = asciiToBytes(ascii); 
console.log(byteArray); // [ 72, 101, 108, 108, 111 ]

// UInt8Array to ascii
function uint8BytesToAscii(byteArray: Uint8Array) {
    return new TextDecoder().decode(byteArray);
}
const uint8array = new Uint8Array([72,101,108,108,111]);
const asciiString2 = uint8BytesToAscii(uint8array);
console.log(asciiString2); // "Hello"

// Ascii to UInt8Array
function asciiToUInt8Bytes(asciiString:string) {
  return new Uint8Array([...asciiString].map(char => char.charCodeAt(0)));
}
const ascii2 = "Hello";
const byteArray2 = asciiToUInt8Bytes(ascii2);
console.log(byteArray2); // Output: Uint8Array(5) [72, 101, 108, 108, 111]



// array to hex
function arrayToHex(byteArray:Uint8Array) :string{
    let hexString = "";
    for(let i=0;i<byteArray.length;i++) {
        hexString += byteArray[i]?.toString(16).padStart(2, '0');
    }
    return hexString;
}
const byteArray3 = new Uint8Array([72,101,108,108,111]);
const hexString = arrayToHex(byteArray3);
console.log(hexString);


// BASE64
const uint8Arr3:Uint8Array = new Uint8Array([72,101,108,108,111]);
const base64Encoded = Buffer.from(uint8Arr3).toString("base64");
console.log(base64Encoded);

// BASE58
function uint8ArrayToBase58(uint8Array: Uint8Array) :string{
    return bs58.encode(uint8Array);
}
const byteArray4 = new Uint8Array([72, 101, 108, 108, 111]); // Corresponds to "Hello"
const base58String = uint8ArrayToBase58(byteArray4);
console.log(base58String); // Output: Base58 encoded string

function base58ToUint8Array(base58String: string) :Uint8Array{
  return bs58.decode(base58String);
}
const base58 = base58String; // Use the previously encoded Base58 string
const byteArrayFromBase58 = base58ToUint8Array(base58);
console.log(byteArrayFromBase58); // Output: Uint8Array(5) [72, 101, 108, 108, 111]
