export interface Category {
	_id: string;
	category: string;
	userid: number;
	createdAt: string;
}

export interface Task {
	_id: string;
	task: string;
	categoryid: string;
	userid: number;
	isDone: boolean;
	timeCreated: string;
	timeUpdated: string;
}