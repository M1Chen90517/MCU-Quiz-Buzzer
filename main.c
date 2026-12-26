#include <reg51.h>
#ifndef LANES
#define LANES 8
#endif
#if LANES != 4 && LANES != 6 && LANES != 8
#error Select 4, 6 or 8 lanes
#endif
/* P1.4 host, P1.0..3 and P2.0..3 players, all active low */
unsigned char code digits[]={63,6,91,79,102,109,125,7,127};
unsigned char state=0; /* 0 idle, 1 armed, 2 collision, 3 locked */
unsigned char winner=0;
void sample(unsigned char keys,unsigned char start) {
    unsigned char n;
    if(start){winner=0; state=0; return;}
    if(state==3) return;
    if(!keys){state=1;return;}
    if(state!=1) return;
    if(keys & (keys-1)){state=2;return;}
    n=1;
    while(keys>1){keys=keys>>1;n++;}
    winner=n;
    state=3;
}
void main(void){
    unsigned char keys,start,prev=0,old=0,count=0;
    P1=255; P2=255; P0=digits[0];
    for(;;){
        keys=((~P1 & 15) | ((~P2 & 15)<<4)) & ((1U<<LANES)-1);
        start=!(P1 & 16);
        if(keys!=prev || start!=old){count=0;prev=keys;old=start;}
        else if(count<100)count++;
        else {sample(keys,start);P0=digits[winner];}
    }
}
