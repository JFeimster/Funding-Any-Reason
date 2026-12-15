const test=require('node:test');
const assert=require('node:assert/strict');
const {readHeight}=require('../embed-resize.js');
const source={},id='w4R2Ad';
const message=(height,formId=id)=>({origin:'https://tally.so',source,data:JSON.stringify({event:'Tally.FormHeight',payload:{formId,height}})});
test('trusted resize can shrink and grow',()=>{assert.equal(readHeight(message(231.5),source,id),232);assert.equal(readHeight(message(1800),source,id),1800)});
test('reject forged origins, sibling frames and mismatched forms',()=>{assert.equal(readHeight({...message(250),origin:'https://evil.example'},source,id),null);assert.equal(readHeight(message(250),{},id),null);assert.equal(readHeight(message(250,'other'),source,id),null)});
test('reject malformed, nonnumeric, unbounded and non-height events',()=>{for(const h of [0,-1,12001,'300',null])assert.equal(readHeight(message(h),source,id),null);assert.equal(readHeight({...message(300),data:'{bad'},source,id),null);assert.equal(readHeight({...message(300),data:{event:'Tally.FormSubmitted',payload:{height:300,formId:id}}},source,id),null)});
