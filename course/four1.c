#include <reg51.h>
#define uchar unsigned char
#define uint  unsigned int

void DelayMS(uint x)
{
    uchar i;
    while (x--)
    {
        for (i = 0; i < 100; i++);
    }
}

void qdqint1 (void) interrupt 2 using 1
{
  uchar key;
  EA=0;
  key=(P1&0x0F);
  switch(key)
  {
    case 0x0E: P0=0x06;break;
	case 0x0D: P0=0x5B;break;
	case 0x0B: P0=0x4F;break;
	case 0x07: P0=0x66;break;
  }
}

void main()
{
  uchar startkey;
  IT1=1;
  EX1=1;
  P1=0xFF;
  P0=0xFF;
  while(1)
  {
  if((startkey=P1&0x10)==0x00)
    {
	 DelayMS(50);
	 if((startkey=P1&0x10)==0x00)
	   {
	    while((startkey=P1&0x10)==0x00);
		EA=1;
		P0=0x3F;
	   }
	}
  }
}
