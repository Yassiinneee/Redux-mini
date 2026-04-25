export const logger =
(store)=>
(next)=>
(action)=> {
const prevState = store.getstate()
const nextstate =store.getstate()
const result =next(action)
console.log('[redux]', action.type , (action,prevState,nextstate))
return result



}