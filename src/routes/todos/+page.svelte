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

async function markCompleted(task: Task) {
	const data = new FormData();
	data.append("taskid", task._id);
	data.append("isDone", String(!task.isDone));
	await fetch("?/markCompleted", {
		method: "POST",
		body: data
	});
	task.isDone = !task.isDone;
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
    #shorten {
        /* limit task display length (show full body on todo/[id] ) */
        display: inline-block;
        max-width: 175px;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .category-window {
	position: absolute;
	top: 20px;
	left: 270px;
    }

.done {
    display: flex;
	flex-direction: column;
	align-items: flex-end;
}
.logout  {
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
    <div class="sidebar">
    <div class="window active">
        <div class="title-bar">
            <div class="title-bar-text">Projects</div>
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
                        <button onclick={() => openCategory(category)} id="shorten">{category.category}</button>
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</div>      

<!-- generate all open window, ideally want them to overlap/cascade but rn theyre just left->right -->
{#each tabs as category, index}
<!-- dynamically render tab placement based on idx to cascade categories -->
<div class="category-window" style={`top:${20 + index * 30}px; left:${270 + index * 30}px;`}>
    <div class="window active">
        <div class="title-bar">
            <div class="title-bar-text" id="shorten">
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
                <!-- display each task as a list of links to they're todo/[id] page need a better way to display -->
                {#each filterTasks(data.tasks, category._id) as task}
                        <input type="checkbox" id="{task._id}" checked={task.isDone} onchange={() => markCompleted(task)}/>
                        <label for="{task._id}"></label>
                        <a href={`/todo/${task._id}`} id="shorten">
                            {task.task}
                        </a>
                        <br>
                {/each}
        </div>
    </div>
</div>
{/each}
</div>


<div class="done">
    <button type="button" class="desktop-icon" onclick={() => goto('/done')}>
	<img src="/world.png" alt="Done" />
	<p>Done</p>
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
