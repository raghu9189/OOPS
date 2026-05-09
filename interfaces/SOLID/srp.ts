class UserRepository {
  save(user: string) {
    console.log(`Saved ${user} to DB`);
  }
}

class EmailService {
  send(user: string) {
    console.log(`Email sent to ${user}`);
  }
}

class UserService {
  constructor(
    private repo: UserRepository,
    private emailService: EmailService
  ) {}

  createUser(user: string) {
    console.log(`User ${user} created`);

    this.repo.save(user);
    this.emailService.send(user);
  }
}

const user = new UserService(new UserRepository(), new EmailService());
user.createUser("Raghu");
