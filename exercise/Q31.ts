let users: string[] = ["Ali", "Ayesha", "Fatima"];

users = [];

if (users.length === 0) {
  console.log("We need to find some users!");
} else {
  for (let user of users) {
    console.log(`Hello, ${user}`);
  }
}

