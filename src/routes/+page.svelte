<script lang="ts">
	import { getAccessToken } from "../spotify/SpotifyConnector"

	const CLIENT_ID = "bf9197f809e94e52afd7b5a6f529f20e";
	const CLIENT_SECRET = "ad236dc60bb54cdca014030e6c2ad192";

	let temp = $state();
</script>

<h1>Welcome to your library project</h1>
<p>Create your package using @sveltejs/package and preview/showcase your work with SvelteKit</p>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<button onclick={() => {temp = getAccessToken(CLIENT_ID, CLIENT_SECRET)}}>
	Try it out!
</button>

{temp}
