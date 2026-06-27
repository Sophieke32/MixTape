import { SpotifyToken } from './SpotifyToken.js';

export async function getAccessToken(CLIENT_ID: string, CLIENT_SECRET: string): Promise<SpotifyToken> {
	const params = new URLSearchParams()
	params.append('client_id', CLIENT_ID)
	params.append('grant_type', 'client_credentials')
	params.append('client_secret', CLIENT_SECRET)

	const result = await fetch('https://accounts.spotify.com/api/token', {
		method: 'POST',
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		body: params
	})

	const text = await result.text()

	if (!result.ok) {
		throw new Error(`Failed to refresh token: ${result.statusText}, ${text}`)
	}

	let token = JSON.parse(text)
	console.log(text)
	console.log(token.get("access_token"))
	return new SpotifyToken(token.get("access_token"), token.get("token_type"), token.get("expires_in"))
}

export async function refreshToken(clientId: string, refreshToken: string) {
	const params = new URLSearchParams();
	params.append("client_id", clientId);
	params.append("grant_type", "refresh_token");
	params.append("refresh_token", refreshToken);

	const result = await fetch("https://accounts.spotify.com/api/token", {
		method: "POST",
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
		body: params
	});

	const text = await result.text();

	if (!result.ok) {
		throw new Error(`Failed to refresh token: ${result.statusText}, ${text}`);
	}

	const json: AccessToken = JSON.parse(text);
	return json;
}

export async function getLikedSongs(token: string) {
	throw Error("Not implemented yet")
}

export async function removeToken(token: string) {
	throw Error("Not implemented yet")
}

