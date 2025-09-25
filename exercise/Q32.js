"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let current_users = ["Ali", "Ayesha", "Fatima", "Usman", "Ahmed"];
let new_users = ["ayesha", "Sana", "ALI", "Zain", "Kashif"];
for (let new_user of new_users) {
    let lower_new = new_user.toLowerCase();
    if (current_users.some(user => user.toLowerCase() === lower_new)) {
        console.log(`Sorry, the username "${new_user}" is already taken. Please choose another one.`);
    }
    else {
        console.log(`The username "${new_user}" is available.`);
    }
}
//# sourceMappingURL=Q32.js.map