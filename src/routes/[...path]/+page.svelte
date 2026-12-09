<script lang="ts">
import { goto } from "$app/navigation";
import { enhance } from '$app/forms';
import type { Category, Task } from '#lib/types';

</script>

<style>
.body {
position: fixed;
inset: 0;

background-image: url("/gb895a4cbwgg1.png");
background-size: cover;
background-position: center;
background-repeat: no-repeat;
}	

.done {
    display: flex;
	flex-direction:column;
	align-items: center;
	justify-content: center;
	height: 100vh;

}
.desktop-icon {
	background: none;
	border: none;
	display: flex;
	flex-direction: column;
	align-items: center;
	cursor: pointer;
	color: black;
	font-size: 12px;
	text-align: center;
    box-shadow: none;
}


</style>

<div class="body">

<div class="done">
	<h1><b>Page Not Found</b></h1>
	<br>
    <button type="button" class="desktop-icon" onclick={() => goto('/todos')}>
	<img src="/world.png" alt="Todos" />
	<p>Todos</p>
    </button>
</div>
</div>
