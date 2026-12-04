import Tools from "../../main/Tools.js";
import BarcodeGenerate, { BarcodeGenerateEvent } from "./barcode-generate.js";
import MultipleScan, { MultipleScanEvent } from "./MultipleScan.js";
import QRCodeGenerate from "./qrcode-generate.js";
import SingleScan, { SingleScanEvent } from "./SingleScan.js";

export default function ToolsManager() { 
 return (`
  <section class="my-20">   
   <div class="m-5 radius-3 d-flex justify-center bg-base">
    <ul class="d-flex flex-wrap p-10 gap-10">
     <li id="barcodeImg" class="list-none cursor-pointer"><img class="w-180 b-10 bc-aqua brs-5" src="../../images/barcode.png"></li>
     <li id="qrcodeImg" class="list-none cursor-pointer"><img class="w-180 b-10 bc-aqua brs-5" src="../../images/qrcode.jpg"></li>
     <li id="singleScanImg" class="list-none cursor-pointer"><img class="w-180 b-10 bc-aqua brs-5" src="../../images/yousuf.jpg"></li>
     <li id="multipleScanImg" class="list-none cursor-pointer"><img class="w-180 b-10 bc-aqua brs-5" src="../../images/yousuf.jpg"></li>
    </ul>
   </div>
  </section>`); 

} // ToolsManager End 



export function EventHandler() {
 document.getElementById('barcodeImg').onclick = ()=> {
  Tools(BarcodeGenerate());
  BarcodeGenerateEvent();
 };
 
 document.getElementById('qrcodeImg').onclick = ()=> {
  Tools(QRCodeGenerate());
 };
 
 document.getElementById('singleScanImg').onclick = ()=> {
  Tools(SingleScan());
  SingleScanEvent();
 };
 
 document.getElementById('multipleScanImg').onclick = ()=> {
  Tools(MultipleScan);
  MultipleScanEvent();
 };
 
 } 
 
