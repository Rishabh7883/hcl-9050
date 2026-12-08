package com.hcl;

import static org.junit.Assert.assertEquals;
import org.junit.Test;

public class CalcTest {
    @Test 
    public void sumTest() {
        Calc c = new Calc();
        int result=c.sum(12,12);
        assertEquals(24,result);
    }
}
