// Estimates only. Not the Team Mars method, which is not published.
function calcTargets(i){
 const n=k=>Number(i[k]),err=m=>({error:m});
 const lim={age:[18,90],height:[130,230],weight:[35,250],steps:[0,40000],lifts:[0,14],cardio:[0,2000],protein:[1.2,3],fat:[.5,1.5]};
 for(const k in lim){if(i[k]===''||i[k]==null||!(n(k)>=lim[k][0]&&n(k)<=lim[k][1]))return err(`Enter ${k} between ${lim[k][0]} and ${lim[k][1]}.`)}
 const w=n('weight'),bf=i.bf===''||i.bf==null?null:n('bf');
 if(bf!==null&&!(bf>=4&&bf<=60))return err('Body fat must be 4–60%, or left blank.');
 const bmr=bf===null?10*w+6.25*n('height')-5*n('age')+(i.sex==='male'?5:-161):370+21.6*w*(1-bf/100);
 const maint=bmr*({desk:1.2,feet:1.35,manual:1.5}[i.job]||1.2)+(n('steps')-5000)*w*.0004+(n('lifts')*4*w+n('cardio')/60*6*w)/7;
 let rate=i.goal==='maintain'?0:n('rate');
 const max=i.goal==='gain'?.5:1;
 if(!(rate>=0&&rate<=max))return err(`Rate must be 0–${max}% of body weight per week.`);
 const kgWeek=w*rate/100,daily=kgWeek*7700/7;
 let high=maint,low=maint;
 if(i.goal==='lose')low=maint-daily*7/5;
 if(i.goal==='gain')low=high=maint+daily;
 const floor=Math.max(bmr,i.sex==='male'?1500:1200);
 if(low<floor)return err('Low days would be below a safe minimum. Choose a slower rate.');
 const p=w*n('protein'),f=w*n('fat'),day=cal=>({cal,p,f,c:(cal-4*p-9*f)/4});
 if(day(low).c<50)return err('Under 50g carbs left. Lower protein, fat or rate.');
 const week=5*low+2*high;
 return {method:bf===null?'Mifflin-St Jeor':'Katch-McArdle',bmr,maint,low:day(low),high:day(high),week,avg:week/7,balance:week-7*maint,kgWeek:i.goal==='lose'?-kgWeek:i.goal==='gain'?kgWeek:0};
}
if(typeof module!=='undefined')module.exports=calcTargets;
