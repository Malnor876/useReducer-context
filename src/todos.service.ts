export class TodosService {
  private static BASE_URL = "https://dummyjson.com/";
  public static get(url: string) {
    return fetch(`${this.BASE_URL}
		${url}`).then((res) => res.json());
  }
}
