const KEY='colocdz-demo-expenses'
export function readExpenses(fallback){try{return JSON.parse(localStorage.getItem(KEY))||fallback}catch{return fallback}}
export function writeExpenses(data){localStorage.setItem(KEY,JSON.stringify(data))}