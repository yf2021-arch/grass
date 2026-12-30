import {seatLines,seatOrder} from './essence-lessons.js?v=1.55.0'
export const titles=['Along the river','Two requests · No lock','One instance · synchronized','One waiter · wait / notify','Last seat · compareAndSet']
// One possible interleaving. The status and timeline refer to the end of
// each illustrated step. + runs, ~ waits, . is idle.
const steps=[
 [
  ['Approaching','Walking along the bank','++','Describe what came into view as you walked along the river.','The path runs along the bank, at right angles to the tracks.'],
  ['Entering the bridge','Near the underpass','++','Say what happened just as you were about to pass under the bridge.','A train bound for central Tokyo had just reached the bridge.'],
  ['Crossing above','Passing underneath','++','Describe the two movements in one sentence.','Use “while” for the longer action. The dotted circle shows where the walker is under the train.'],
  ['Heading into town','Back in the open','++','Describe the instant your paths crossed.','The routes cross at different heights. Neither traveler has to wait.']
 ],
 [
  ['Reads 1','Request arrives','++','Two people try to book the last seat at almost the same time.','A and B are threads in one JVM, using the same seat counter.','A: int n = seats;  // 1',1],
  ['Holds a copy','Reads 1','.+','Describe what both callers believe.','A has not written back yet. Each thread has its own copy of the old value.','B: int n = seats;  // 1',1],
  ['Confirmed','Holds the old value','+.','Say who confirmed the booking first.','Each caller checks its local copy before writing.','A: if (n > 0) seats = n - 1;',0,'A confirmed'],
  ['Confirmed','Confirmed','.+','Explain the unexpected result despite having just one seat.','Both callers reported success. The counter still looks correct at zero.','B: if (n > 0) seats = n - 1;',0,'Double booking']
 ],
 [
  ['Acquires lock','Request arrives','++','Say who acquired the lock first.','Both calls use the same object. The synchronized instance method locks that object.','synchronized boolean reserve()',1,'X holds the lock'],
  ['Checks seat count','Blocked on lock','+~','Describe what Y is waiting for while X checks the seat count.','The lock covers both the check and the update.','if (seats == 0) return false;',1,'X holds the lock'],
  ['Confirms and exits','Waiting to enter','+~','Describe the two things X did in sequence.','Returning from the synchronized method releases this lock.','seats--; return true;',0,'Lock released'],
  ['Confirmed','Finds no seat','.+','Say what was already true by the time Y checked.','Y acquires the lock and checks the current count.','if (seats == 0) return false;',0,'1 booking']
 ],
 [
  ['Finds no seat','Will cancel','+.','Say what A must wait for.','In this version A can wait for a cancellation. Both methods synchronize on the same object.','while (seats == 0) wait();',0,'A holds the lock'],
  ['Waiting for a seat','Acquires lock','~+','Explain what A gave up in order to wait.','Calling wait() releases this monitor. B can now enter the cancellation method.','A: wait()    B: cancel()',0,'B holds the lock'],
  ['Waiting for a seat','Cancels a booking','~+','Describe the change in availability.','B is still inside the synchronized method.','B: seats++;',1,'B holds the lock'],
  ['Blocked on lock','Still inside cancel()','~+','Say why A cannot resume yet, even after being notified.','A is the only waiter here. Notification does not transfer the lock.','B: notify();',1,'B holds the lock'],
  ['Waiting for lock','Exits cancel()','~+','Describe the moment B leaves the synchronized method.','A now has a chance to get the lock back.','B: return;',1,'Lock released'],
  ['Rechecks the seat','Done','+.','Say what A does again after getting the lock back.','Always recheck in a loop. Another thread could get there first, or a wake-up could be spurious.','A: while (seats == 0) wait();',1,'A holds the lock'],
  ['Confirmed','Done','+.','Say that A finally managed to get a seat.','The seat was still available when A checked again.','A: seats--; return true;',0,'1 booking']
 ],
 [
  ['Expects 1','Expects 1','++','Describe the condition for changing the count to zero.','Only the last seat is modeled. The counter is an AtomicInteger shared by both threads.','AtomicInteger seats = new AtomicInteger(1);',1],
  ['Update succeeded','Has not tried yet','+.','Say who got the seat just ahead of the other caller.','The comparison and the write happen in a single atomic operation.','X: seats.compareAndSet(1, 0) → true',0,'X confirmed'],
  ['Confirmed','Update failed','.+','Explain why Y could not update the count.','Y expected 1 but found 0. This attempt changes nothing and reports that the train is full.','Y: seats.compareAndSet(1, 0) → false',0,'1 booking']
 ]
]
const quiz={
 '0-1':['Which path does the walker follow?',['Across the river','Along the bank'],1,'Follow the vertical footpath, not the tracks.'],
 '1-2':['After B writes its copy back, how many callers report success?',['Two','One'],0,'B still has a copy of the old count.'],
 '2-1':['Can Y check the seat count before X releases the lock?',['Yes','No'],1,'Both callers use the same monitor.'],
 '3-2':['Immediately after B calls notify(), who still holds the lock?',['A','B'],1,'Waking a thread and releasing the lock are separate events.'],
 '4-1':['What will the same CAS return for Y?',['false','true'],0,'The current count is now zero.']
}
export const lengths=steps.map(group=>group.length)
export function frame(m,k,flip=false){
 const reverse=flip&&(m===2||m===4)
 const order=s=>seatOrder(s,reverse)
 const [a,b,,cue,hint,code='',open,status='Seat 03']=steps[m][k]
 const question=quiz[m+'-'+k]
 return {cue:order(cue),hint:order(hint),code:order(code),open,status:order(status),
  line:order(seatLines[m][k]),question:question&&[order(question[0]),...question.slice(1)],
  lanes:[0,1].map(i=>{
   const index=reverse?1-i:i
   return {state:[a,b][index],track:steps[m].map((s,j)=>j<=k?s[2][index]:'.')}
  })}
}
