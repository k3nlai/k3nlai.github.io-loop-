import Dexie,{type Table} from 'dexie';import type {AppData} from '../types';
class LoopDB extends Dexie{records!:Table<{key:string;value:AppData},string>;constructor(){super('loop-local');this.version(1).stores({records:'key'})}}
const db=new LoopDB();const key='app-data';const defaults:AppData={topics:[],cards:[],attempts:[],settings:{theme:'system',dailyGoalMinutes:10,newCardsPerDay:10,retireAfterStreak:4},logs:[]};
export async function loadData():Promise<AppData>{try{return (await db.records.get(key))?.value??JSON.parse(localStorage.getItem(key)||'null')??defaults}catch{return defaults}}
export async function saveData(data:AppData){try{await db.records.put({key,value:data})}catch{localStorage.setItem(key,JSON.stringify(data))}}
