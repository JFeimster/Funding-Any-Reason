/* Strict, opt-in resize receiver. Never forward query parameters or inspect submission data.
 * Tally resize message compatibility must be confirmed in a real browser before
 * treating dynamic resizing as validated. Unknown messages retain CSS fallback.
 */
(function(root,factory){
 const api=factory();
 if(typeof module==="object"&&module.exports)module.exports=api;
 if(root)root.FundingEmbedResize=api;
})(typeof window!=="undefined"?window:null,function(){
 "use strict";
 function readHeight(message,expectedSource,formId){
   if(!expectedSource||message?.source!==expectedSource||message.origin!=="https://tally.so")return null;
   let data=message.data;
   if(typeof data==="string"){
     if(data.length>1024)return null;
     try{data=JSON.parse(data);}catch(_){return null;}
   }
   if(!data||typeof data!=="object"||data.event!=="Tally.FormHeight")return null;
   const p=data.payload;
   if(!p||p.formId!==formId||typeof p.height!=="number"||!Number.isFinite(p.height)||p.height<100||p.height>12000)return null;
   return Math.ceil(p.height);
 }
 return {readHeight};
});
