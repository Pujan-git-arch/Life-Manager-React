export function saveUser(user){
localStorage.setItem('lm_user', JSON.stringify(user))
}
export function getUser(){
try { return JSON.parse(localStorage.getItem('lm_user')) } catch { return null }
}
export function setLoggedIn(flag){
localStorage.setItem('lm_logged', flag ? '1' : '')
}
export function isLoggedIn(){
return !!localStorage.getItem('lm_logged')
}
export function logout(){
localStorage.removeItem('lm_logged')
}