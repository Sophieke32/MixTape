interface User {
	id: string;
	clientId: string;
}

class AnonymousUser implements User {
	clientId: string;
	id: string;


	constructor(clientId: string, id: string) {
		this.clientId = clientId;
		this.id = id;
	}
}