const button=document.getElementById("btn");

const promiseAPI1=()=>{
return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        fetch("https://dummyjson.com/posts").then((res)=>res.json().then((data)=>{
            displayPosts(data.posts,['id', 'title', 'body']);
            resolve("Api 1 done")
        }))
    },1000);
})
}

const promiseAPI2=()=>{
return new Promise((resolve,reject)=>{
    setTimeout(()=>{
   fetch("https://dummyjson.com/products").then((res)=>res.json().then((data)=>
  { 
     displayProducts(data.products,["id","title","price"])
            resolve("Api 2 done")}
));
    },2000);

})
}

const promiseAPI3=()=>{
return new Promise((resolve,reject)=>{
    setTimeout(()=>{
  fetch("https://dummyjson.com/todos"
    ).then((res)=>res.json().then((data)=>
         { 
     displayTodos(data.todos
     ,["id","todo","completed"]);
            resolve("Api 3 done")}
    ));
    },3000);
})
}

const generateTable=(dataArray,keys)=>{
    let table='<table><thead><tr>';
    keys.forEach(key=> table+=`<th>${key}</th>`)

    table+='</tr></thead><tbody>';
    dataArray.forEach(item=>{
     table+='<tr>';
     keys.forEach(key=> table+=`<td>${item[key]}</td>`);
     table+='</tr>';
    });
 table += '</tbody></table>';
      return table;
}


const displayPosts=(data)=>{
   const section = document.getElementById('postsSection');
      section.innerHTML = '<h2>Posts</h2>' + generateTable(data,
       ['id', 'title', 'body']);
}


const displayProducts=(data)=>{
  const section = document.getElementById('productsSection');
      section.innerHTML = '<h2>Products</h2>' + generateTable(data,
      [  'id', 'title', 'price']);
}


const displayTodos=(data)=>{
   const section = document.getElementById('todosSection');
      section.innerHTML = '<h2>Todos</h2>' + generateTable(data,
       [ 'id', 'todo', 'completed']);
}

const handleStart=()=>{
promiseAPI1().then((data)=>{
 console.log(data);
 return promiseAPI2();
}).then((data)=>{
console.log(data);
return promiseAPI3();
}).then((data)=>{
console.log(data);
})
}

button.addEventListener("click",handleStart);
