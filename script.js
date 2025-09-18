// Initial references

const refreshbtn = document.getElementById('refresbtn');
const testOutput = document.getElementById('chapcha');
let text = '';

// text Generate
const textGenerator = () => {
  let generatedTest = '';
  // total 9 letters hence loop of 3
  for (let i = 0; i < 3; i++) {
    // 65, 90 number are capital letters
    generatedTest += String.fromCharCode(rendommNumber(65, 90));
    // 97, 122 number are small letters
    generatedTest += String.fromCharCode(rendommNumber(97, 122));
    // 48, 57  are forsm 0-9
    generatedTest += String.fromCharCode(rendommNumber(48, 57));
  }
  return generatedTest;
};
// Generate random numbers between a given rage
const rendommNumber = (min, max) =>
  Math.floor(Math.random() * (max - min + 1) + min);
testOutput.innerHTML = textGenerator();

// refreshe rendome number

const troggorfun = () => {
  refreshbtn.value = '';
  text = textGenerator();
  testOutput.innerHTML = text;
};
