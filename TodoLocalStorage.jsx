const todoKey="ReactTodo";
export const getLocalStorage = () => {
  try {
    const rawTodo = localStorage.getItem(todoKey);
    if (!rawTodo) return []; // if nothing in localStorage
    return JSON.parse(rawTodo); // valid JSON
  } catch (error) {
    console.error("Error parsing localStorage:", error);
    return []; // fallback if parsing fails
  }
};
export const setLocalStorage=(Task)=>{
   return localStorage.setItem(todoKey,JSON.stringify(Task));
}