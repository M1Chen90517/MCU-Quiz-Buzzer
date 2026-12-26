#include <reg51.h>
#define uchar unsigned char
#define uint  unsigned int
#define A_SHIFT   0
#define B_SHIFT   0
#define START_MSK 0x10

void DelayMS(uint x)
{
    uchar i;
    while (x--)
    {
        for (i = 0; i < 100; i++);
    }
}

void qdqint1(void) interrupt 2 using 1
{
    uchar key;
    EA = 0;
    key = (uchar)((P1 >> A_SHIFT) & 0x0F);
    switch (key)
    {
        case 0x0E: P0 = 0x06; break;
        case 0x0D: P0 = 0x5B; break;
        case 0x0B: P0 = 0x4F; break;
        case 0x07: P0 = 0x66; break;
        default:
        {
            key = (uchar)((P2 >> B_SHIFT) & 0x0F);
            switch (key)
            {
                case 0x0E: P0 = 0x6D; break;
                case 0x0D: P0 = 0x7D; break;
                case 0x0B: P0 = 0x07; break;
                case 0x07: P0 = 0x7F; break;
                default:   EA = 1;     break;
            }
        }
    }
}

void main()
{
    uchar startkey;

    IT1 = 1;
    EX1 = 1;
    EA  = 1;

    P1 = 0xFF;
    P2 = 0xFF;
    P0 = 0x3F;

    while (1)
    {
        startkey = (uchar)(P1 & START_MSK);
        if (startkey == 0x00)
        {
            DelayMS(50);
            startkey = (uchar)(P1 & START_MSK);
            if (startkey == 0x00)
            {
                while ((P1 & START_MSK) == 0x00);
                P0 = 0x3F;
                EA = 1;
            }
        }
    }
}
