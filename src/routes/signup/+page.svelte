
<script lang="ts">
	import { goto } from '$app/navigation';
    import { authClient } from '#lib/auth-client';
    let email = $state('');
    let password = $state('');
    async function signup() {
        const result = await authClient.signUp.email({ email, password, name: email });
        if (!result.error) {
		goto('/todos');
		}
    }
</script>

<style>
	.body {
		position: fixed;
		inset: 0;

		background-image: url('/w7loginbackground.jpg');
		background-size: cover;
		background-position: center;

		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}
    .signup {
	display: flex;
	flex-direction: column;
	align-items: center;
    }
	button {
        width: 155px;
	}
	#accountmsg {
		color: grey;
		font-size: 9;
	}
</style>

<div class="body">
	<div class="signup">
		<img src="/w7loginphoto.png" alt="Profile"/>

		<input bind:value={email} type="email" placeholder="Email"/>
		<input bind:value={password} type="password" placeholder="Password"/>
		<button onclick={signup}>signup</button>
		<a href="/login" id="accountmsg">Already have an account?</a>
	</div>
</div>