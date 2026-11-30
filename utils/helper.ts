export class Helper {
  static getLoginDetails() {
    return {
      email: process.env.APP_EMAIL ?? "",
      password: process.env.APP_PASSWORD ?? "",
    };
  }
}
