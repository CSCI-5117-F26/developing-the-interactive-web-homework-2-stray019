<script lang="ts">
import { goto } from "$app/navigation";
let {data} = $props();
let categories = $state(data.categories);
</script>

<style>

    /* need this to remove the border around background */
    :global(html),
    :global(body) {
        width: 100%;
        height: 100%;
        margin: 0;
    }

    .body {
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    min-height: 100vh;

    background-image: url("/gb895a4cbwgg1.png");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    }

    .sidebar {
        padding-left: 0.5rem;
        padding-top: 0.5rem;
        width: 250px;

    }
    .main {
        padding-left: 0.5rem;
        padding-top: 0.5rem;
        width: 900px;
    }
</style>

<div class="body">
    <div class="sidebar">
    <div class="window active" style="max-width: 500px">
        <div class="title-bar">
            <div class="title-bar-text">Categories</div>
                <div class="title-bar-controls">
                    <button aria-label="Minimize"></button>
                    <button aria-label="Maximize"></button>
                    <button aria-label="Close"></button>
                </div>
        </div>
        <div class="window-body has-space">
                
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

