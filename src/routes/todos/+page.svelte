<script lang="ts">
import { goto } from "$app/navigation";
import { enhance } from '$app/forms';
import type { Category, Task } from '#lib/types';
let {data} = $props();
let categories = $state(data.categories);
//let tabs = $state([]);
// need to explicitly declare types or else errors everywhere
let tabs = $state<Category[]>([]);

function openCategory(category: Category) {
	let found = false;
	for (let i = 0; i < tabs.length; i++) {
        // check if clicked tab already open, if not add element to page
		if (tabs[i]._id === category._id) {
			found = true;
			break;
		}
	}
	if (!found) {
		tabs.push(category);
	}
}

function closeCategory(id: string) {
	let temp = [];
	for (let i = 0; i < tabs.length; i++) {
        // add all tabs except closed to temp array then overwrite tabs
		if (tabs[i]._id !== id) {
			temp.push(tabs[i]);
		}
	}
	tabs = temp;
}

function filterTasks(tasks: Task[], categoryid: string) {
	let temp = [];

	for (let i = 0; i < tasks.length; i++) {
		if (tasks[i].categoryid === categoryid) {
			temp.push(tasks[i]);
		}
	}
	return temp;
}

</script>

<style>
    /* flexbox stuff for organizing divs/import background image */
    .body {
    position: fixed;
    inset: 0;
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    min-height: 100vh;
    flex-wrap: wrap;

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
    }
</style>

<div class="body">
    <div class="sidebar">
    <div class="window active">
        <div class="title-bar">
            <div class="title-bar-text">Categories</div>
                <div class="title-bar-controls">
                    <button aria-label="Minimize"></button>
                    <button aria-label="Maximize"></button>
                    <button aria-label="Close"></button>
                </div>
        </div>
        <div class="window-body has-space">
            <form method="POST" action="?/addCategory" use:enhance>
                <input type="text" name="category" placeholder="Enter a category" required/>
                <button type="submit">Add category</button>
            </form>
            <ul role="menu">
                {#each data.categories as category}
                    <li role="menuitem">
                        <button onclick={() => openCategory(category)}>{category.category}</button>
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</div>      

<!-- generate all open window, ideally want them to overlap/cascade but rn theyre just left->right -->
{#each tabs as category, index}
<div class="category-window">
    <div class="window active">
        <div class="title-bar">
            <div class="title-bar-text">
                {category.category}
            </div>
            <div class="title-bar-controls">
                <button aria-label="Close" onclick={() => closeCategory(category._id)}></button>
            </div>
        </div>
        <div class="window-body">
            <!-- adds tasks to whichever category you're in need to pass userid too when i actually get users set up -->
            <form method="POST" action="?/addTask" use:enhance>
                <input type="hidden" name="categoryid" value={category._id}/>
                <input type="text" name="task" placeholder="Enter a task" required/>
                <button type="submit">
                    Add Task
                </button>
            </form>
            <ul>
                <!-- display each task as a list of links to they're todo/[id] page need a better way to display -->
                {#each filterTasks(data.tasks, category._id) as task}
                <li>
                    <a href={`/todo/${task._id}`}>{task.task}</a>
                </li>
                {/each}
            </ul>
        </div>
    </div>
</div>
{/each}
</div>

