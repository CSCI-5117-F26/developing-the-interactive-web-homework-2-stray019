<script lang="ts">
import { goto } from "$app/navigation";
let {data} = $props();
let categories = $state(data.categories);
</script>

<style>
    .body {
        display: flex;
        justify-content:flex-start;
    }
    .sidebar {
	width: 250px;
    padding-right: 1rem;

    }
    .main {
        flex: 1;
        padding-left: 1rem;
    }
</style>

<div class="body">
    <div class="window active" style="max-width: 300px">
        <div class="title-bar">
            <div class="title-bar-text">Categories</div>
                <div class="title-bar-controls">
                    <button aria-label="Minimize"></button>
                    <button aria-label="Maximize"></button>
                    <button aria-label="Close"></button>
                </div>
        </div>
        <div class="window-body has-space">
                <div class="sidebar">
                    <form method="POST" action="?/addCategory">
                        <input type="text" name="category" placeholder="Enter a category" required/>
                        <button type="submit">
                            Add category
                        </button>
                    </form>
                    <ul role="menu">
                        {#each data.categories as category}
                            <li role="menuitem"><a href="#{category.category}">{category.category}</a></li>
                        {/each}
                    </ul>
                </div>
            </div>
        </div>      

    <div class ="main">
        <div class="window active">
            <div class="title-bar">
                <div class="title-bar-text">Todos</div>
                    <div class="title-bar-controls">
                        <button aria-label="Minimize"></button>
                        <button aria-label="Maximize"></button>
                        <button aria-label="Close"></button>
                    </div>
            </div>
            <div class="window-body has-space">
                <ul>
                    {#each data.tasks as task}
                        <li>
                            {task.task}
                            {#if task.isDone}
                                task done
                            {/if}
                        </li>
                    {/each}
                </ul>
            <form method="POST" action="?/addTask">
                <input type="text" name="task" placeholder="Enter a task" required/>
                <button type="submit">
                    Add Task
                </button>
            </form>
            </div>
        </div>
    </div>
</div>

