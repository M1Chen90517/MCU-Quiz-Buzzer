const assert=require('node:assert/strict'),fs=require('node:fs'),replay=require('./replay');
const src=fs.readFileSync(require('node:path').join(__dirname,'main.c'),'utf8');
const sample=src.split('unsigned char start) {')[1].split('void main')[0].replace('unsigned char n;','let n;');
const loop=src.slice(src.indexOf('if(keys!=prev'),src.lastIndexOf('P0=digits')).trim();
const ref=()=>Function('let state=0,winner=0,count=0,prev=0,old=0;function sample(keys,start){'+sample+
 'return (mask)=>{const keys=mask&255,start=mask>>8;'+loop+'}return [count,state,winner]}')();
let checked=0;
for(const lanes of [4,6,8]){
  for(let m=0;m<2**lanes;m++){
    const names=Array.from({length:lanes},(_,i)=>i+1).filter(n=>m&(1<<(n-1))).join('+')||'-';
    const sequence=['101 -','102 '+names,'102 1','102 H+1','102 1','102 -','102 '+lanes].join('\n');
    const tick=ref();
    for(const r of replay(sequence,lanes)){
      assert.deepEqual([r.count,r.state,r.winner],tick(r.mask));checked++;
    }
  }
}
const example=replay('101 -\n101 1\n102 1+2\n102 2\n102 -\n102 2');
assert.equal(example[99].sampled,false);
assert.equal(example[100].state,1);
assert.equal(example[201].winner,0);
assert.equal(example[303].state,2);
assert.equal(example[405].state,2);
assert.equal(example.at(-1).winner,2);
for(const s of ['','0 1','1 5','10001 -','1 H+H','1 1+1'])assert.throws(()=>replay(s,4));
console.log('PASS',checked,'polls vs extracted C logic, collision recovery and invalid inputs');
