<script lang="ts">
    import { authClient } from '#lib/auth-client';
	import { goto } from '$app/navigation';

    let email = $state('');
    let password = $state('');

    async function login() {
    try {
        const result = await authClient.signIn.email({ email, password });
        if (result.error) {
            // need error msg
            return;
        }
        goto("/todos");
    } catch (err) {
        console.error("Login failed:", err);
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
    .login {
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
	<div class="login">
		<img src="/w7loginphoto.png" alt="Profile"/>

		<input bind:value={email} type="email" placeholder="Email"/>
		<input bind:value={password} type="password" placeholder="Password"/>
		<button onclick={login} class="login-button">Login</button>
		<a href="/signup" id="accountmsg">Don't have an account?</a>
	</div>
</div>