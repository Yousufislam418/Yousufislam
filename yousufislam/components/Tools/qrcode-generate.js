

export default function QRCodeGenerate(){ 

//==============================>
 document.body.insertAdjacentHTML("afterbegin",` 
 <section id="qrcodeGenerateSection" class="pos-absolute wp-100 min-hp-100 left-0 top-0 bg-0">
 <div class="m-10">
 <div class="d-flex bg-base gap-20 items-center p-10 brs-10">
  <h2 class="clr-blue m-0 p-3 fs-25">QR code generator</h2>    
  <a href="" class="btn-sm td-none">Back</a>
 </div>
 <!----------------------------->
  <div class="bg-base d-flex items-center p-10 gap-13 brs-10 mt-3">
   <input type="text" id="qrcodeInput" class="input max-w-300" placeholder="Enter qrcode text" autofocus>   
   <input type="button" class="btn-sm btn-primary" onclick="makeQR()" value="Generate">   
  </div>
 <!----------------------------->
  <div class="d-flex justify-center bg-base mt-3 p-30 brs-10">
  <div class="text-center">
   <div id="qrcode" class="d-flex justify-center p-10 b-3 bc-aqua brs-8"></div>
   <h3 class="m-10 clr-navy bsw-8 ls-1 brs-20 p-8 fs-25" id="qrcodeText"></h3>
  </div>
  </div>

  </div>
 </section>`);
//==============================>



 window.makeQR = function() {
  const inputValue = document.getElementById('qrcodeInput').value;
  const qrcode = document.getElementById("qrcode"); 
  const qrcodeText = document.getElementById('qrcodeText'); 
   qrcode.innerHTML = "";

  if(inputValue == ''){
    alert('Please type qrcode text');
    return;
  }
 
   new QRCode(qrcode, {
      text: inputValue, width: 220, height: 220
   },
    qrcodeText.innerHTML = inputValue
);  
} // makeQR function end
  



} // QRCode Generate function end

