const accountId = 123329
let accountEmail = "vihaar@gmail.com"
var acccountPassward = "12345"
accountCity = "Noida"
let accountState;

// accountId = 5 // not allowed

accountEmail = "sangam@gmail.com"
acccountPassward = "212121"
accountCity = "kampil"


console.log(accountId);

/*
Prefer not to use 'var'
because of issue in block scope and functional scope
*/

console.table([accountId, accountEmail, acccountPassward, accountCity, accountState])