import test from 'node:test';import assert from 'node:assert/strict';import {stats,plus,date} from '../lib/model.ts';
const p={id:'one',consent:1},joined=plus(date(),-450),first={id:'1',trainee:'one',status:'Employed',employer:'Demo',joined,observed:joined,salary:19000};
test('unknown retention remains in denominator',()=>{const s=stats([p],[first]);assert.equal(s.six.eligible,1);assert.equal(s.six.unknown,1);assert.equal(s.six.rate,0)});
test('same job confirmed beyond 365 days',()=>{const s=stats([p],[first,{...first,id:'2',observed:date()}]);assert.equal(s.twelve.rate,100)});
test('new employer not same job retention',()=>{assert.equal(stats([p],[first,{...first,id:'2',employer:'Other',observed:date()}]).six.rate,0)});
test('withdrawn person excluded',()=>assert.equal(stats([{...p,consent:0}],[first]).active,0));
