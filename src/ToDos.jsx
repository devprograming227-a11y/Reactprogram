
function ToDos() {
    return (
        <div>
            <h1>Anil Sidhu Todos</h1>
            <img
                src="https://picsum.photos/300/200"
                alt="Random"
            />
            <ul>
                <li>Invernt new traffic lights</li>
                <li>Reherse a movie scrnr</li>
                <li>Improve the spectrum technology</li>
            </ul>
            <button onClick={() => alert("function called")}>click me</button>
        </div>
    );
}
export default ToDos;