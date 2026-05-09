"use strict";
class UserRepository {
    save(user) {
        console.log(`Saved ${user} to DB`);
    }
}
class EmailService {
    send(user) {
        console.log(`Email sent to ${user}`);
    }
}
class UserService {
    repo;
    emailService;
    constructor(repo, emailService) {
        this.repo = repo;
        this.emailService = emailService;
    }
    createUser(user) {
        console.log(`User ${user} created`);
        this.repo.save(user);
        this.emailService.send(user);
    }
}
const user = new UserService(new UserRepository(), new EmailService());
user.createUser("Raghu");
