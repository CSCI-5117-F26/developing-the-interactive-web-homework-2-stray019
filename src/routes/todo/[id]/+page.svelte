<script lang="ts">
    import { goto } from "$app/navigation";
	let { data } = $props();
	let task = data.task;
	let taskText = $state(task.task);
	let isDone = $state(task.isDone);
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
    #title {
        /* limit task display length (show full body on todo/id ) */
        display: inline-block;
        max-width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    #task-text {
        max-width: 100%;
        overflow-wrap: break-word;
        word-wrap: break-word;
        white-space: normal;
        padding: 0.5em;
    }
    #status {
        padding:0.5em;
    }
    .logout  {
    display: flex;
	flex-direction: column;
	align-items: flex-end;
    }
    .done {
    display: flex;
	flex-direction: column;
	align-items: flex-end;
    }
    .desktop-icon {
        background: none;
        border: none;
        display: flex;
        flex-direction: column;
        align-items: center;
        color: white;
        font-size: 14px;
        text-align: center;
        box-shadow: none; /* 7.css gives it a white box shadow outline automatically */
    }
</style>


<div class="body">
        <div class="display">
        <div class="window active">
            <div class="title-bar">
                <div class="title-bar-text" id="title">
                    {task.task}
                </div>
            <div class="title-bar-controls">
                    <button aria-label="Close" onclick={() => goto("/todos")}></button>
            </div>
            </div>
            <div class="window-body">
                <form method="POST" action="?/saveTask">
                <label for="task">Task:</label>
                <textarea id="task" name="task" rows="5" style="width:100%;" bind:value={taskText}></textarea>
                <input type="hidden" name="taskid" value={task._id}/>
                <input type="checkbox" id="isDone" name="isDone" bind:checked={isDone}/>
                <label for="isDone">{isDone ? "Completed" : "Incomplete"}</label>

                <button type="submit">Save</button>
            </form>
            </div>
        </div>
    </div>
</div>

<div class="done">
    <button type="button" class="desktop-icon" onclick={() => goto('/todos')}>
	<img src="/world.png" alt="Todos" />
	<p>Todos</p>
    </button>
</div>


<div class="logout">
    <form method="POST" action="?/logout">
	<button type="submit" class="desktop-icon">
		<img src="/close.png" alt="Logout" />
		<p>Logout</p>
	</button>
    </form>
</div>