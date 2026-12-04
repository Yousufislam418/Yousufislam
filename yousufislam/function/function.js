
// bh-slys-server url
export const dbUrl = 'https://bh-slys-server.vercel.app';

//======================================================>
// Show hide Elements
export function showElementById(element){
   const elementId = document.getElementById(element);
    elementId.classList.remove('none');
}
export function hideElementById(element){
   const elementId = document.getElementById(element);
    elementId.classList.add('none');
} 
//=================================================>
// Copy Element by id value
export function copyElementByIdValue(element) {
 const elementId = document.getElementById(element);
  navigator.clipboard.writeText(elementId.value);
}
// Copy Element by id innerText
export function copyElementByIdInnerText(element) {
 const elementId = document.getElementById(element);
  navigator.clipboard.writeText(elementId.innerText);
}
//===========================================================> 
document.Remove = function(elements) {
 const elementId = document.getElementById(elements);
 const parents = elementId.parentNode;
 parents.removeChild(elementId);
}




//===========================================================>
//===========================================================> 
// Date Time Management
//===========================================================> 
 function dateTimes() {
  const dates = Date.now();
  const dateTime = new Date();
  const date = dateTime.toDateString();
  const time = dateTime.toLocaleTimeString();
  const year = dateTime.getFullYear();
  const month = dateTime.getMonth() + 1;
  const day = dateTime.getDay();
  const minutes = dateTime.getMinutes();
  const seconds = dateTime.getSeconds();
  const miliseconds = dateTime.getMilliseconds();
//-------------------------------------------------------------------------->
 return {dates, date, time, year, month, day, minutes, seconds, miliseconds}
} 
//-------------------------------------------------------------------------------------------->
export const {dates, date, time, year, month, day, minutes, seconds, miliseconds} = dateTimes(); 
//----------------------------------------------------------------------------------------------->
//===============================================================================================>

