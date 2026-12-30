const c=require('./calc.js'),a=require('assert');
const b={age:30,sex:'female',height:168,weight:70,bf:'',job:'desk',steps:8000,lifts:4,cardio:60,goal:'lose',rate:.5,protein:2,fat:.8};
for(const x of [{},{sex:'male'},{age:55},{height:190,weight:95},{bf:25},{job:'manual'},{goal:'maintain'},{goal:'gain',rate:.25},{rate:.25}]){
 const r=c({...b,...x});a(!r.error,r.error);
 for(const d of [r.low,r.high])a(Math.abs(d.p*4+d.c*4+d.f*9-d.cal)<.01);
 a(Math.abs(r.week-(5*r.low.cal+2*r.high.cal))<.01);
}
a.strictEqual(c({...b,bf:25}).method,'Katch-McArdle');
for(const x of [{age:12},{weight:''},{rate:3},{bf:90},{weight:'abc'},{steps:0,lifts:0,cardio:0,rate:1},{protein:3,fat:1.5,rate:1}])a(c({...b,...x}).error,JSON.stringify(x));
console.log('calculator tests passed');
