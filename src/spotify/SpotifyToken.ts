import { refreshToken } from './SpotifyConnector.js';

export class SpotifyToken {
	private _token: string;
	private _type: string;
	private _expiresAt: number;

	constructor(token: string, type: string, expiresIn: number) {
		this._token = token;
		this._type = type;
		this._expiresAt = (Date.now() * 1000) + expiresIn;
	}


	get token(): string {
		if (this._expiresAt < (Date.now() - 60)) {
			refreshToken()
		}
		return this._token;
	}

	get type(): string {
		return this._type;
	}

	get expiresIn(): number {
		return this._expiresIn;
	}
}