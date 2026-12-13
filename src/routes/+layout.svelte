<script>
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Footer from '#lib/components/Footer.svelte';
	import '#lib/global.css';
	import "layerchart/core.css";
	import NavBar from '#lib/components/NavBar.svelte';

	let { children } = $props();

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link rel="icon" href="/assets/img/press_kit/community_legitiawards_logo.png" />
	<title>Community LegitiAwards</title>
	<meta property="og:title" content="The Community LegitiAwards" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="{page.url.origin}" />
	<meta property="og:image" content="/assets/img/press_kit/community_legitiawards_banner.png" />
</svelte:head>

<NavBar />

{@render children()}

<Footer />
