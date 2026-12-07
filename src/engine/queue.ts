import type {Card} from '../types';import {localDate} from './sm2';
function interleave(items:Card[]){const groups=new Map<string,Card[]>();for(const card of items){const key=card.topicId||'journal';groups.set(key,[...(groups.get(key)||[]),card])}const result:Card[]=[];while([...groups.values()].some(group=>group.length)){for(const group of groups.values()){const card=group.shift();if(card)result.push(card)}}return result}
export function buildQueue(cards:Card[],cap:number,today=localDate()){
 const due=cards.filter(c=>c.status!=='retired'&&c.dueDate<=today&&(c.repetitions>0||c.createdAt.slice(0,10)<today)).sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
 const fresh=cards.filter(c=>c.status!=='retired'&&c.repetitions===0&&c.createdAt.slice(0,10)>=today&&c.dueDate<=today).slice(0,cap);
 return [...interleave(due),...interleave(fresh)];
}
