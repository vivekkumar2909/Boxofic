async function solve() {
    const data = await fetch('https://dummyjson.com/users');


    res = data.json();

    console.log(data);

    return res;
}

export default solve;