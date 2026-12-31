// Manual review states. These are workflow decisions, never calculated compliance scores.
export const reviewStates=['Needs review','Action planned','Reviewed'];
const rank={high:0,moderate:1,review:2};
export function createReviewQueue(audit){
 return (audit?.findings||[]).map((f,index)=>({id:index+1,severity:f.severity,line:f.line??null,rule:f.rule,title:f.title,fix:f.fix,status:reviewStates[0]})).sort((a,b)=>(rank[a.severity]??3)-(rank[b.severity]??3)||(a.line??0)-(b.line??0)||a.id-b.id);
}
export function moveReview(queue,id,status){
 if(!reviewStates.includes(status))throw Error('Unknown review status');
 return queue.map(row=>row.id===id?{...row,status}:row);
}
export function reviewSummary(queue){
 return {total:queue.length,needsReview:queue.filter(r=>r.status===reviewStates[0]).length,planned:queue.filter(r=>r.status===reviewStates[1]).length,reviewed:queue.filter(r=>r.status===reviewStates[2]).length};
}
export function filterReview(queue,severity='all',status='all'){
 return queue.filter(r=>(severity==='all'||r.severity===severity)&&(status==='all'||r.status===status));
}
// Escape spreadsheet formula prefixes and preserve CSV delimiters safely.
function csvCell(value){let s=String(value??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
export function reviewCSV(queue){
 const fields=['id','severity','line','rule','title','fix','status'];
 return [fields.join(','),...queue.map(r=>fields.map(k=>csvCell(r[k])).join(','))].join('\n');
}
