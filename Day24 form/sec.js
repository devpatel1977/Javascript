const form=document.querySelector('form');

form.addEventListener('submit',()=>{

    // const first=document.getElementById('first');
    // console.log(first.value);

    const dev = new FormData(form);

    for(let [ key,value] of dev.entries() )
    {
        console.log(key,value);
    }


    document.body.append(form.value);

})

// form.appendChild(body);