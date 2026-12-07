<script lang="ts">
    import { goto } from "$app/navigation";
	let { data } = $props();
	let task = data.task;
    
</script>

<style>
    .body {
    position: fixed;
	inset: 0;
    display: flex;
    justify-content: center;
    /* idk if i like centering the height it looks weird */
    /* align-items: center; */
    min-height: 100vh;
    flex-wrap: wrap;

    background-image: url("/gb895a4cbwgg1.png");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    }
    .display {
        width: 500px;
        padding-top: 300px;
    }

</style>


<div class="body">
        <div class="display">
        <div class="window active">
            <div class="title-bar">
                <div class="title-bar-text">
                    {task.task}
                </div>
            <div class="title-bar-controls">
                    <button aria-label="Close" onclick={() => goto("/todos")}></button>
            </div>
            </div>
            <div class="window-body">
                <p>Task: {task.task}</p>
                <p>Status: {task.isDone}</p>
            </div>
        </div>
    </div>
</div>