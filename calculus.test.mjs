import assert from 'node:assert/strict';
import {catalogue,build,validate,checkAnswer} from './docs/calculus-engine.mjs';
import {parse} from './docs/engine.mjs';
assert.equal(parse('x/y',0,{x:6,y:3}),2);
assert.ok(Math.abs(parse('sin(pi/2)+cos(0)')-2)<1e-12);
assert.throws(()=>parse('window.x',0,{x:2}));
for(const set of catalogue){assert.equal(validate(set.id,set.p),'');const m=build(set.id,set.p);assert.equal(m.stages.length,4);for(const stage of m.stages)for(const q of stage.questions)assert.ok(checkAnswer(q,q.answer),`${set.id}: ${q.label} -> ${q.answer}`);}
const c=build('circle',{r:5,x0:3});assert.equal(c.point[1],4);assert.equal(c.slope,-.75);assert.equal(c.second,-25/64);
const q1=build('yx',{x0:2,y0:3});assert.ok(Math.abs(q1.slope-1.5)<1e-12);
const q2=build('xy',{x0:2,y0:3});assert.ok(Math.abs(q2.slope-1.5)<1e-12);
assert.ok(checkAnswer(q1.stages[1].questions[1],'(y/x^2)/(1/x)'));
assert.equal(checkAnswer(q1.stages[1].questions[1],'1'),false);
assert.ok(validate('circle',{r:5,x0:5}));
assert.ok(validate('inverse',{a:0,b:2,x0:3}));
assert.ok(validate('rational',{a:2,b:-2,x0:4}));
assert.ok(validate('linear',{a:Infinity,b:1,x0:2}));
assert.equal(checkAnswer({type:'number',value:0},''),false);
console.log('Calculus: all canonical answers, domain restrictions, quotient rules and expression checks passed.');
for (const id of ['circle','mixed','yx','xy','trig','exponential']) {
  const s=catalogue.find(s=>s.id===id),m=build(s.id,s.p),h=1e-5,x=s.p.x0;
  const estimate=(m.fn(x+h)-m.fn(x-h))/(2*h);
  assert.ok(Math.abs(estimate-m.slope)<1e-6,`${id}: finite-difference slope check`);
}
for(const s of catalogue)for(let n=0;n<8;n++){
  const p={...s.p};if(p.r)p.r+=n*.3;if('a' in p)p.a+=n*.2;if('b' in p)p.b+=n*.1;p.x0+=n*.03;if('y0' in p)p.y0+=n*.02;
  assert.equal(validate(s.id,p),'');
  for(const stage of build(s.id,p).stages)for(const q of stage.questions)assert.ok(checkAnswer(q,q.answer),`${s.id}: variation ${n}`);
}
console.log('Finite-difference slope verification and 96 parameter variations passed.');
