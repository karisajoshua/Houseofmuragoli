import {describe,it,expect} from "vitest";
import {sanitizeCart} from "@/lib/cartStorage";
const line={variantId:"variant",productId:"product",slug:"shirt",name:"Shirt",size:"M",color:"Black",priceCents:2099,currency:"KES",quantity:2};
describe("Saved shopping bags",()=>{
  it("preserves valid saved choices and totals",()=>expect(sanitizeCart([line])).toEqual([line]));
  it("discards malformed data before it can break currency rendering or totals",()=>{
    expect(sanitizeCart([null,{variantId:"x",quantity:1},{...line,currency:"invalid"},{...line,priceCents:-1},{...line,priceCents:NaN},{...line,quantity:Infinity}])).toEqual([]);
    expect(sanitizeCart({items:[line]})).toEqual([]);
  });
  it("combines duplicate variants and enforces the checkout quantity limit",()=>{
    expect(sanitizeCart([line,{...line,quantity:99}])[0]?.quantity).toBe(99);
    expect(sanitizeCart([{...line,quantity:1000}])[0]?.quantity).toBe(99);
  });
});
