const fs=require('fs'),assert=require('assert').strict;
const c=fs.readFileSync('main.c','utf8').split('unsigned char start) {')[1].split('void main')[0].replace('unsigned char n;','let n;');
const js=fs.readFileSync('index.html','utf8').split('<script>')[1].split('const $')[0];
let checks=0;
for(const src of [js,'let state=0,winner=0;function sample(keys,start){'+c]){
 const step=Function(src+';return (k,r=0)=>{sample(k,r);return [state,winner]}')();
 for(const n of [4,6,8])for(let k=0;k<2**n;k++){
  assert.deepEqual(step(k,1),[0,0]);assert.deepEqual(step(0),[1,0]);
  const ones=k.toString(2).split('1').length-1;
  const expected=ones===1?[3,k.toString(2).length]:[ones?2:1,0];
  assert.deepEqual(step(k),expected);
  if(ones===1){assert.deepEqual(step(0),expected);assert.deepEqual(step(3),expected)}
  if(ones>1){assert.deepEqual(step(1),[2,0]);assert.deepEqual(step(0),[1,0]);assert.deepEqual(step(2),[3,2])}
  checks++;
 }
}
console.log('PASS',checks,'model/mask pairs');
