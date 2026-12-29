'use strict';
// One record per polling loop. A changed input resets 100 countdown rounds.
function replay(text, lanes=8){
  if(![4,6,8].includes(lanes))throw Error('请选择 4、6 或 8 路');
  let remaining=100,last=0,state=0,winner=0;
  const rows=[];
  text.split(/\r?\n/).forEach((line,i)=>{
    if(!line.trim())return;
    const m=line.trim().match(/^(\d+)\s+(-|[1-8H](?:\+[1-8H])*)$/);
    const fail=()=>{throw Error('第 '+(i+1)+' 行格式、路数或长度错误')};
    if(!m||+m[1]<1||rows.length+(+m[1])>10000)fail();
    let mask=0;
    if(m[2]!=='-')for(const key of m[2].split('+')){
      if(+key>lanes)fail();
      const bit=key==='H'?256:1<<(+key-1);
      if(mask&bit)fail();
      mask|=bit;
    }
    for(let t=0;t<+m[1];t++){
      const sampled=mask===last&&remaining===0;
      if(mask!==last){remaining=100;last=mask}
      else if(remaining)remaining--;
      else if(mask&256){state=0;winner=0}
      else if(state!==3){
        if(mask===0)state=1;
        else if(state===1){
          if(mask&(mask-1))state=2;
          else {state=3;winner=1+Math.log2(mask)}
        }
      }
      rows.push({round:rows.length+1,mask,sampled,count:100-remaining,state,winner});
    }
  });
  if(!rows.length)throw Error('请填写至少一个时间段');
  return rows;
}
if(typeof module!=='undefined')module.exports=replay;
